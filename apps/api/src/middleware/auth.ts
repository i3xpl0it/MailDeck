import type { Request, Response, NextFunction } from "express";
import { createPbClient } from "../utils/pocketbase.js";

export interface AuthRequest extends Request {
  userId?: string;
  pb?: ReturnType<typeof createPbClient>;
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Missing or invalid authorization header" });
    return;
  }

  const token = authHeader.slice(7);
  const pb = createPbClient();

  try {
    pb.authStore.save(token, null);
    // Verify the token is valid by fetching the auth record
    const authData = await pb.collection("users").authRefresh();
    req.userId = authData.record.id;
    req.pb = pb;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}
