import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import { createFileStore, type DataStore } from "../src/repositories/file-store.js";
import { DataSetSchema, type DataSet } from "../src/domain/schemas.js";
import type { DeviceStatusCounts, DeviceSummary } from "../src/domain/types.js";

export const FIXED_NOW = new Date("2026-02-01T10:00:00.000Z");

export async function createTestStore(overrides?: Partial<DataSet>): Promise<{
  store: DataStore;
  cleanup: () => Promise<void>;
}> {
  const dir = await mkdtemp(path.join(tmpdir(), "tenant-device-status-"));
  const dataPath = path.join(dir, "dev.json");
  const seedPath = path.join(dir, "seed.json");

  const seedModule = await import("../data/seed.json", { with: { type: "json" } });
  const baseData = DataSetSchema.parse(seedModule.default);
  const data = DataSetSchema.parse({ ...baseData, ...overrides });

  await writeFile(seedPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
  await writeFile(dataPath, `${JSON.stringify(data, null, 2)}\n`, "utf8");

  return {
    store: createFileStore({ dataPath, seedPath }),
    cleanup: async () => {
      await rm(dir, { recursive: true, force: true });
    }
  };
}


export function extractDevices(result: unknown): DeviceSummary[] {
  if (Array.isArray(result)) {
    return result as DeviceSummary[];
  }

  if (result && typeof result === "object" && "devices" in result && Array.isArray((result as { devices?: unknown }).devices)) {
    return (result as { devices: DeviceSummary[] }).devices;
  }

  throw new Error("Expected result to be DeviceSummary[] or { devices: DeviceSummary[] }");
}

export function extractCounts(result: unknown): DeviceStatusCounts {
  if (result && typeof result === "object" && "counts" in result) {
    return (result as { counts: DeviceStatusCounts }).counts;
  }

  throw new Error("Expected result to contain counts");
}
