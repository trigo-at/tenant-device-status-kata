import { createFileStore, type DataStore } from "../repositories/file-store.js";
import { GetDeviceSummariesInputSchema } from "../domain/schemas.js";
import type { DeviceSummary, GetDeviceSummariesInput } from "../domain/types.js";

export const STALE_AFTER_MINUTES = 15;

export type DeviceStatusService = {
  getDeviceSummaries: (input: GetDeviceSummariesInput) => Promise<DeviceSummary[]>;
};

export async function getDeviceSummaries(
  input: GetDeviceSummariesInput,
  store: DataStore = createFileStore()
): Promise<DeviceSummary[]> {
  // The input schema is provided intentionally. Keep or move this validation
  // during the exercise, but do not remove runtime validation entirely.
  const parsedInput = GetDeviceSummariesInputSchema.parse(input);

  // The JSON file store validates the persisted data with Zod as well.
  const data = await store.load();

  void parsedInput;
  void data;

  // TODO: implement during the interview.
  throw new Error("Not implemented yet");
}

export function createDeviceStatusService(store: DataStore = createFileStore()): DeviceStatusService {
  return {
    getDeviceSummaries: (input) => getDeviceSummaries(input, store)
  };
}

export const deviceStatusService = createDeviceStatusService();
