import PocketBase from "pocketbase";

const PB_URL = process.env.PB_URL || "http://localhost:8090";

export function createPbClient(): PocketBase {
  return new PocketBase(PB_URL);
}

let adminPb: PocketBase | null = null;

export async function getAdminPb(): Promise<PocketBase> {
  if (adminPb && adminPb.authStore.isValid) {
    return adminPb;
  }
  adminPb = createPbClient();
  await adminPb.collection("_superusers").authWithPassword(
    process.env.PB_ADMIN_EMAIL || "admin@example.com",
    process.env.PB_ADMIN_PASSWORD || "changeme",
  );
  return adminPb;
}
