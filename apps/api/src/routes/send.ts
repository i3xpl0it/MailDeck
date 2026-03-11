import { Router } from "express";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";
import { getAdminPb } from "../utils/pocketbase.js";

export const sendRoutes = Router();

// Send email
sendRoutes.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { account_id, to, cc, bcc, subject, body_html } = req.body;

    if (!account_id || !to || !subject) {
      res.status(400).json({ error: "Missing required fields: account_id, to, subject" });
      return;
    }

    // TODO: Implement actual email sending via Gmail API / SMTP
    // For now, return success placeholder
    console.log(`[send] Email from account ${account_id} to ${to}: ${subject}`);

    res.json({ success: true, message: "Email sent" });
  } catch (err) {
    console.error("[send] Error:", err);
    res.status(500).json({ error: "Failed to send email" });
  }
});

// Schedule email for later
sendRoutes.post("/scheduled", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { account_id, to, subject, body_html, send_at } = req.body;

    if (!account_id || !to || !subject || !send_at) {
      res.status(400).json({ error: "Missing required fields" });
      return;
    }

    const pb = await getAdminPb();
    const scheduled = await pb.collection("scheduled_emails").create({
      user: req.userId,
      account_id,
      to_addresses: Array.isArray(to) ? to : [to],
      subject,
      body_html,
      send_at,
      sent: false,
    });

    res.json({ success: true, id: scheduled.id });
  } catch (err) {
    console.error("[send] Schedule error:", err);
    res.status(500).json({ error: "Failed to schedule email" });
  }
});
