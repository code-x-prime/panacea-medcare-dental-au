import { mkdir, readFile, writeFile, appendFile } from "node:fs/promises";
import path from "node:path";

export const followUpStatuses = ["new", "contacted", "qualified_lead", "treatment_quote_issued", "patient_converted", "closed"] as const;
export type FollowUpStatus = (typeof followUpStatuses)[number];

export type LeadRecord = {
  id: string;
  createdAt: string;
  attribution: Record<string, string>;
  sourceCampaign: string;
  treatment: string;
  provider: string;
  state: string;
  hasQuote: string;
  consent: { respond: boolean; shareWithProvider: boolean; marketing: boolean };
  followUpStatus: FollowUpStatus;
  contact: Record<string, string | undefined>;
  uploadFile?: string;
};

/** Swap this adapter for a database, CRM or Google Sheet. See README "Connecting a CRM". */
export interface LeadStore {
  save(record: LeadRecord, upload?: { name: string; bytes: Buffer }): Promise<void>;
  setStatus(id: string, status: FollowUpStatus): Promise<boolean>;
}

// Private folder, never under /public. Not persistent on serverless hosts.
const dir = () => path.resolve(/*turbopackIgnore: true*/ process.env.LEAD_DATA_DIR || "./data");

export const fileStore: LeadStore = {
  async save(record, upload) {
    await mkdir(path.join(dir(), "uploads"), { recursive: true });
    if (upload) await writeFile(path.join(dir(), "uploads", upload.name), upload.bytes, { mode: 0o600 });
    await appendFile(path.join(dir(), "leads.jsonl"), JSON.stringify(record) + "\n", { mode: 0o600 });
  },
  async setStatus(id, status) {
    const file = path.join(dir(), "leads.jsonl");
    const lines = (await readFile(file, "utf8").catch(() => "")).split("\n").filter(Boolean);
    let found = false;
    const next = lines.map((line) => {
      const record = JSON.parse(line) as LeadRecord;
      if (record.id !== id) return line;
      found = true;
      return JSON.stringify({ ...record, followUpStatus: status });
    });
    if (found) await writeFile(file, next.join("\n") + "\n");
    return found;
  },
};
