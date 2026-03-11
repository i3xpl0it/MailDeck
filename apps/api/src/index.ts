import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import cron from "node-cron";
import { accountRoutes } from "./routes/accounts.js";
import { syncRoutes } from "./routes/sync.js";
import { sendRoutes } from "./routes/send.js";
import { aiRoutes } from "./routes/ai.js";
import { syncAllAccounts } from "./sync/syncAll.js";
import { processScheduledEmails } from "./sync/scheduled.js";
import { refreshExpiringTokens } from "./sync/tokenRefresh.js";

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10mb" }));

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", service: "maildeck-api", timestamp: new Date().toISOString() });
});

// Routes
app.use("/api/accounts", accountRoutes);
app.use("/api/sync", syncRoutes);
app.use("/api/send", sendRoutes);
app.use("/api/ai", aiRoutes);

// Cron jobs
const syncInterval = process.env.SYNC_INTERVAL_SECONDS || "60";

// Sync all active accounts
cron.schedule(`*/${Math.max(1, Math.floor(Number(syncInterval) / 60))} * * * *`, () => {
  console.log("[cron] Syncing all accounts...");
  syncAllAccounts().catch((err) => console.error("[cron] Sync error:", err));
});

// Process scheduled emails every minute
cron.schedule("*/1 * * * *", () => {
  processScheduledEmails().catch((err) => console.error("[cron] Scheduled send error:", err));
});

// Refresh expiring OAuth tokens every 30 minutes
cron.schedule("*/30 * * * *", () => {
  refreshExpiringTokens().catch((err) => console.error("[cron] Token refresh error:", err));
});

app.listen(PORT, () => {
  console.log(`[maildeck-api] Running on port ${PORT}`);
});

export default app;
