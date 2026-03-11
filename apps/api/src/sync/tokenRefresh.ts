import { google } from "googleapis";
import { decrypt, encrypt } from "../utils/encryption.js";
import { getAdminPb } from "../utils/pocketbase.js";

export async function refreshExpiringTokens(): Promise<void> {
  const pb = await getAdminPb();

  // Find tokens expiring in the next 35 minutes
  const threshold = new Date(Date.now() + 35 * 60 * 1000).toISOString();

  const accounts = await pb.collection("connected_accounts").getFullList({
    filter: `is_active = true && provider = "gmail" && token_expiry <= "${threshold}" && token_expiry != ""`,
  });

  if (accounts.length === 0) return;

  console.log(`[token-refresh] Refreshing ${accounts.length} expiring tokens`);

  for (const account of accounts) {
    try {
      const oauth2Client = new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
      );

      oauth2Client.setCredentials({
        refresh_token: decrypt(account.refresh_token),
      });

      const { credentials } = await oauth2Client.refreshAccessToken();

      await pb.collection("connected_accounts").update(account.id, {
        access_token: encrypt(credentials.access_token || ""),
        token_expiry: credentials.expiry_date
          ? new Date(credentials.expiry_date).toISOString()
          : "",
      });

      console.log(`[token-refresh] Refreshed token for ${account.email_address}`);
    } catch (err) {
      console.error(`[token-refresh] Failed for ${account.email_address}:`, err);
    }
  }
}
