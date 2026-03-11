import { getAdminPb } from "../utils/pocketbase.js";

export async function processScheduledEmails(): Promise<void> {
  const pb = await getAdminPb();

  const now = new Date().toISOString();
  const pending = await pb.collection("scheduled_emails").getFullList({
    filter: `sent = false && send_at <= "${now}"`,
  });

  if (pending.length === 0) return;

  console.log(`[scheduled] Processing ${pending.length} scheduled emails`);

  for (const email of pending) {
    try {
      // TODO: Implement actual sending via the connected account's provider
      // For now, mark as sent
      console.log(`[scheduled] Sending scheduled email: ${email.subject} to ${JSON.stringify(email.to_addresses)}`);

      await pb.collection("scheduled_emails").update(email.id, {
        sent: true,
        sent_at: new Date().toISOString(),
      });
    } catch (err) {
      console.error(`[scheduled] Failed to send email ${email.id}:`, err);
      await pb.collection("scheduled_emails").update(email.id, {
        error: String(err),
      });
    }
  }
}
