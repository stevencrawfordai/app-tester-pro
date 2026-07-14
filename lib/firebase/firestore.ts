import { getFirestoreAdmin, isFirebaseAdminConfigured } from "@/lib/firebase/admin";
import type { Lead, LeadNote, LeadStatus } from "@/types/lead";

const LEADS_COLLECTION = "leads";

/**
 * In-memory mock store, used whenever FIREBASE_SERVICE_ACCOUNT_JSON is not
 * set. Kept on globalThis so it survives Next.js dev hot-reloads within a
 * single process. This is a MOCK MODE, not a production data store — data
 * is lost on server restart.
 */
declare global {
  // eslint-disable-next-line no-var
  var __aiKnightsMockLeadStore: Map<string, Lead> | undefined;
}

function getMockStore(): Map<string, Lead> {
  if (!globalThis.__aiKnightsMockLeadStore) {
    globalThis.__aiKnightsMockLeadStore = new Map();
  }
  return globalThis.__aiKnightsMockLeadStore;
}

export function isUsingMockLeadStore(): boolean {
  return !isFirebaseAdminConfigured();
}

function generateId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export async function createLead(lead: Omit<Lead, "id">): Promise<Lead> {
  const id = generateId();
  const record: Lead = { ...lead, id };

  const db = getFirestoreAdmin();
  if (db) {
    await db.collection(LEADS_COLLECTION).doc(id).set(record);
    return record;
  }

  getMockStore().set(id, record);
  return record;
}

export async function getLead(id: string): Promise<Lead | null> {
  const db = getFirestoreAdmin();
  if (db) {
    const doc = await db.collection(LEADS_COLLECTION).doc(id).get();
    return doc.exists ? (doc.data() as Lead) : null;
  }
  return getMockStore().get(id) ?? null;
}

export async function listLeads(clientSlug?: string): Promise<Lead[]> {
  const db = getFirestoreAdmin();
  if (db) {
    let query = db.collection(LEADS_COLLECTION).orderBy("createdAt", "desc");
    const snapshot = await query.get();
    let leads = snapshot.docs.map((d) => d.data() as Lead);
    if (clientSlug) leads = leads.filter((l) => l.clientSlug === clientSlug);
    return leads;
  }

  let leads = Array.from(getMockStore().values());
  if (clientSlug) leads = leads.filter((l) => l.clientSlug === clientSlug);
  return leads.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function findRecentLeadsByPhone(
  phone: string,
  clientSlug: string
): Promise<Lead[]> {
  const all = await listLeads(clientSlug);
  return all.filter((l) => l.phone === phone);
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus,
  patch: Partial<Lead> = {}
): Promise<Lead | null> {
  const db = getFirestoreAdmin();
  const now = new Date().toISOString();

  if (db) {
    const ref = db.collection(LEADS_COLLECTION).doc(id);
    await ref.update({ ...patch, status, updatedAt: now });
    const doc = await ref.get();
    return doc.exists ? (doc.data() as Lead) : null;
  }

  const store = getMockStore();
  const existing = store.get(id);
  if (!existing) return null;
  const updated: Lead = { ...existing, ...patch, status, updatedAt: now };
  store.set(id, updated);
  return updated;
}

export async function addLeadNote(id: string, note: LeadNote): Promise<Lead | null> {
  const existing = await getLead(id);
  if (!existing) return null;
  const notes = [...existing.notes, note];
  return updateLeadStatus(id, existing.status, { notes });
}
