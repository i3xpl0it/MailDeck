import { getAdminPb } from "../utils/pocketbase.js";
import { syncGmailAccount } from "./gmailSync.js";
import { syncImapAccount } from "./imapSync.js";

export async function syncAllAccounts(userId?: string): Promise<void> {
  const pb = await getAdminPb();

  let filter = 'is_active = true';
  if (userId) {
    filter += ` && user = "${userId}"`;
  }

  const accounts = await pb.collection("connected_accounts").getFullList({ filter });

  console.log(`[sync] Found ${accounts.length} active accounts to sync`);

  for (const account of accounts) {
    try {
      switch (account.provider) {
        case "gmail":
          await syncGmailAccount(account);
          break;
        case "outlook":
          // TODO: Implement Outlook/MS Graph sync
          console.log(`[sync] Outlook sync not yet implemented for ${account.email_address}`);
          break;
        case "yahoo":
        case "imap":
          await syncImapAccount(account);
          break;
        default:
          console.warn(`[sync] Unknown provider: ${account.provider}`);
      }
    } catch (err) {
      console.error(`[sync] Error syncing ${account.email_address}:`, err);
      // Continue to next account — don't crash the loop
    }
  }
}
