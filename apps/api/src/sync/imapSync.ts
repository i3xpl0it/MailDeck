import { ImapFlow } from "imapflow";
import type { RecordModel } from "pocketbase";
import { decrypt } from "../utils/encryption.js";
import { getAdminPb } from "../utils/pocketbase.js";

const MAX_EMAILS_PER_SYNC = Number(process.env.MAX_EMAILS_PER_SYNC) || 200;

export async function syncImapAccount(account: RecordModel): Promise<void> {
  console.log(`[imap-sync] Syncing ${account.email_address}...`);

  const client = new ImapFlow({
    host: account.imap_host,
    port: account.imap_port || 993,
    secure: true,
    auth: {
      user: account.email_address,
      pass: decrypt(account.access_token),
    },
    logger: false,
  });

  try {
    await client.connect();

    const lock = await client.getMailboxLock("INBOX");
    try {
      // Determine search criteria
      const since = account.synced_at ? new Date(account.synced_at) : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Default: last 30 days

      const messages = client.fetch(
        { since, uid: true },
        {
          uid: true,
          envelope: true,
          bodyStructure: true,
          source: true,
          flags: true,
        },
        { changedSince: BigInt(0) },
      );

      const pb = await getAdminPb();
      let count = 0;

      for await (const msg of messages) {
        if (count >= MAX_EMAILS_PER_SYNC) break;

        try {
          const messageId = String(msg.uid);

          // Check if already synced
          const existing = await pb.collection("emails").getList(1, 1, {
            filter: `message_id = "${messageId}" && account_id = "${account.id}"`,
          });
          if (existing.totalItems > 0) continue;

          const envelope = msg.envelope;
          const fromAddr = envelope.from?.[0];
          const toAddrs = envelope.to || [];

          // Extract body from source
          let bodyText = "";
          if (msg.source) {
            bodyText = msg.source.toString();
          }

          const snippet = bodyText.slice(0, 200).replace(/\s+/g, " ").trim();

          await pb.collection("emails").create({
            user: account.user,
            account_id: account.id,
            message_id: messageId,
            thread_id: envelope.messageId || "",
            from_address: fromAddr ? `${fromAddr.name || ""}@${fromAddr.host || ""}` : "",
            from_name: fromAddr?.name || fromAddr?.address || "",
            to_addresses: toAddrs.map((a) => `${a.name || ""} <${a.address || ""}>`),
            cc_addresses: (envelope.cc || []).map((a) => `${a.name || ""} <${a.address || ""}>`),
            subject: envelope.subject || "(No Subject)",
            body_html: "",
            body_text: bodyText,
            snippet,
            has_attachments: !!msg.bodyStructure?.childNodes?.some((n) => n.disposition === "attachment"),
            is_read: msg.flags?.has("\\Seen") || false,
            is_starred: msg.flags?.has("\\Flagged") || false,
            is_archived: false,
            labels: msg.flags ? Array.from(msg.flags) : [],
            received_at: envelope.date?.toISOString() || new Date().toISOString(),
            synced_at: new Date().toISOString(),
          });

          count++;
        } catch (err) {
          console.error(`[imap-sync] Error processing message:`, err);
        }
      }

      console.log(`[imap-sync] Synced ${count} messages for ${account.email_address}`);
    } finally {
      lock.release();
    }

    // Update last sync time
    const pb = await getAdminPb();
    await pb.collection("connected_accounts").update(account.id, {
      synced_at: new Date().toISOString(),
    });
  } finally {
    await client.logout();
  }
}
