import { google } from "googleapis";
import type { RecordModel } from "pocketbase";
import { decrypt } from "../utils/encryption.js";
import { getAdminPb } from "../utils/pocketbase.js";

const MAX_EMAILS_PER_SYNC = Number(process.env.MAX_EMAILS_PER_SYNC) || 200;

export async function syncGmailAccount(account: RecordModel): Promise<void> {
  console.log(`[gmail-sync] Syncing ${account.email_address}...`);

  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
  );

  oauth2Client.setCredentials({
    access_token: decrypt(account.access_token),
    refresh_token: decrypt(account.refresh_token),
  });

  const gmail = google.gmail({ version: "v1", auth: oauth2Client });

  // Fetch messages since last sync
  const query = account.synced_at
    ? `after:${Math.floor(new Date(account.synced_at).getTime() / 1000)}`
    : "";

  const messageList = await gmail.users.messages.list({
    userId: "me",
    q: query,
    maxResults: MAX_EMAILS_PER_SYNC,
  });

  const messages = messageList.data.messages || [];
  console.log(`[gmail-sync] Found ${messages.length} messages for ${account.email_address}`);

  const pb = await getAdminPb();

  for (const msg of messages) {
    try {
      if (!msg.id) continue;

      // Check if already synced
      const existing = await pb.collection("emails").getList(1, 1, {
        filter: `message_id = "${msg.id}" && account_id = "${account.id}"`,
      });
      if (existing.totalItems > 0) continue;

      // Fetch full message
      const full = await gmail.users.messages.get({
        userId: "me",
        id: msg.id,
        format: "full",
      });

      const headers = full.data.payload?.headers || [];
      const getHeader = (name: string) => headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value || "";

      const subject = getHeader("subject");
      const from = getHeader("from");
      const to = getHeader("to");
      const cc = getHeader("cc");
      const date = getHeader("date");

      // Extract body
      let bodyHtml = "";
      let bodyText = "";
      const parts = full.data.payload?.parts || [];

      if (full.data.payload?.body?.data) {
        bodyText = Buffer.from(full.data.payload.body.data, "base64url").toString("utf8");
      }
      for (const part of parts) {
        if (part.mimeType === "text/html" && part.body?.data) {
          bodyHtml = Buffer.from(part.body.data, "base64url").toString("utf8");
        } else if (part.mimeType === "text/plain" && part.body?.data) {
          bodyText = Buffer.from(part.body.data, "base64url").toString("utf8");
        }
      }

      // Parse from name/email
      const fromMatch = from.match(/^(.+?)\s*<(.+?)>$/);
      const fromName = fromMatch ? fromMatch[1]?.trim().replace(/"/g, "") : from;
      const fromAddress = fromMatch ? fromMatch[2] : from;

      const snippet = full.data.snippet || bodyText.slice(0, 200);

      await pb.collection("emails").create({
        user: account.user,
        account_id: account.id,
        message_id: msg.id,
        thread_id: full.data.threadId || "",
        from_address: fromAddress,
        from_name: fromName,
        to_addresses: to.split(",").map((e) => e.trim()),
        cc_addresses: cc ? cc.split(",").map((e) => e.trim()) : [],
        subject,
        body_html: bodyHtml,
        body_text: bodyText,
        snippet,
        has_attachments: (full.data.payload?.parts || []).some((p) => p.filename && p.filename.length > 0),
        is_read: !(full.data.labelIds || []).includes("UNREAD"),
        is_starred: (full.data.labelIds || []).includes("STARRED"),
        is_archived: !(full.data.labelIds || []).includes("INBOX"),
        labels: full.data.labelIds || [],
        received_at: date ? new Date(date).toISOString() : new Date().toISOString(),
        synced_at: new Date().toISOString(),
      });
    } catch (err) {
      console.error(`[gmail-sync] Error processing message ${msg.id}:`, err);
    }
  }

  // Update last sync time
  await pb.collection("connected_accounts").update(account.id, {
    synced_at: new Date().toISOString(),
  });

  console.log(`[gmail-sync] Completed sync for ${account.email_address}`);
}
