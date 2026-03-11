import PocketBase from "pocketbase";

const PB_URL = import.meta.env.VITE_PB_URL || "http://localhost:8090";

export const pb = new PocketBase(PB_URL);

// Disable auto-cancellation for concurrent requests
pb.autoCancellation(false);
