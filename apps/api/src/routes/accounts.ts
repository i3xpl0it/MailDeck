import { Router } from "express";
import { google } from "googleapis";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";
import { encrypt } from "../utils/encryption.js";
import { getAdminPb } from "../utils/pocketbase.js";

export const accountRoutes = Router();

// Initiate Gmail OAuth flow
accountRoutes.post("/connect/gmail", requireAuth, async (req: AuthRequest, res) => {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI,
    );

    const url = oauth2Client.generateAuthUrl({
      access_type: "offline",
      prompt: "consent",
      scope: [
        "https://www.googleapis.com/auth/gmail.readonly",
        "https://www.googleapis.com/auth/gmail.send",
        "https://www.googleapis.com/auth/gmail.modify",
        "https://www.googleapis.com/auth/userinfo.email",
      ],
      state: req.userId,
    });

    res.json({ url });
  } catch (err) {
    console.error("[accounts] Gmail connect error:", err);
    res.status(500).json({ error: "Failed to initiate Gmail OAuth" });
  }
});

// Gmail OAuth callback
accountRoutes.get("/callback/gmail", async (req, res) => {
  try {
    const { code, state: userId } = req.query;
    if (!code || !userId) {
      res.status(400).json({ error: "Missing code or state parameter" });
      return;
    }

    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI,
    );

    const { tokens } = await oauth2Client.getToken(code as string);
    oauth2Client.setCredentials(tokens);

    // Get user email
    const gmail = google.gmail({ version: "v1", auth: oauth2Client });
    const profile = await gmail.users.getProfile({ userId: "me" });
    const emailAddress = profile.data.emailAddress;

    // Store encrypted tokens in PocketBase
    const pb = await getAdminPb();
    await pb.collection("connected_accounts").create({
      user: userId as string,
      provider: "gmail",
      email_address: emailAddress,
      display_name: emailAddress,
      color_tag: "#6366F1",
      access_token: encrypt(tokens.access_token || ""),
      refresh_token: encrypt(tokens.refresh_token || ""),
      token_expiry: tokens.expiry_date ? new Date(tokens.expiry_date).toISOString() : "",
      is_active: true,
    });

    // Redirect back to app settings
    res.redirect(`${process.env.APP_URL || "http://localhost:3000"}/app/settings?connected=gmail`);
  } catch (err) {
    console.error("[accounts] Gmail callback error:", err);
    res.status(500).json({ error: "Failed to complete Gmail OAuth" });
  }
});

// Connect IMAP account
accountRoutes.post("/connect/imap", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { email_address, display_name, imap_host, imap_port, smtp_host, smtp_port, username, password, color_tag } = req.body;

    if (!email_address || !imap_host || !imap_port || !username || !password) {
      res.status(400).json({ error: "Missing required IMAP fields" });
      return;
    }

    // Store with encrypted credentials
    const pb = await getAdminPb();
    await pb.collection("connected_accounts").create({
      user: req.userId,
      provider: "imap",
      email_address,
      display_name: display_name || email_address,
      color_tag: color_tag || "#64748B",
      access_token: encrypt(password),
      imap_host,
      imap_port: Number(imap_port),
      smtp_host: smtp_host || imap_host,
      smtp_port: Number(smtp_port) || 587,
      is_active: true,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("[accounts] IMAP connect error:", err);
    res.status(500).json({ error: "Failed to connect IMAP account" });
  }
});

// List connected accounts (no tokens exposed)
accountRoutes.get("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const pb = await getAdminPb();
    const accounts = await pb.collection("connected_accounts").getFullList({
      filter: `user = "${req.userId}"`,
      fields: "id,provider,email_address,display_name,color_tag,is_active,created",
    });
    res.json(accounts);
  } catch (err) {
    console.error("[accounts] List error:", err);
    res.status(500).json({ error: "Failed to list accounts" });
  }
});

// Remove account
accountRoutes.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    const pb = await getAdminPb();
    const account = await pb.collection("connected_accounts").getOne(req.params.id);
    if (account.user !== req.userId) {
      res.status(403).json({ error: "Not your account" });
      return;
    }
    await pb.collection("connected_accounts").delete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error("[accounts] Delete error:", err);
    res.status(500).json({ error: "Failed to delete account" });
  }
});
