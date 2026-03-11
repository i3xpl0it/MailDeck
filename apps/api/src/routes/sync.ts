import { Router } from "express";
import { requireAuth, type AuthRequest } from "../middleware/auth.js";
import { syncAllAccounts } from "../sync/syncAll.js";

export const syncRoutes = Router();

// Trigger sync for all accounts of the authenticated user
syncRoutes.post("/all", requireAuth, async (req: AuthRequest, res) => {
  try {
    await syncAllAccounts(req.userId);
    res.json({ success: true, message: "Sync triggered" });
  } catch (err) {
    console.error("[sync] Manual sync error:", err);
    res.status(500).json({ error: "Sync failed" });
  }
});

// Trigger sync for a specific account
syncRoutes.post("/:accountId", requireAuth, async (req: AuthRequest, res) => {
  try {
    // TODO: Implement per-account sync
    res.json({ success: true, message: `Sync triggered for account ${req.params.accountId}` });
  } catch (err) {
    console.error("[sync] Account sync error:", err);
    res.status(500).json({ error: "Sync failed" });
  }
});
