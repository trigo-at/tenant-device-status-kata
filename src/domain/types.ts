import type { DeviceStatus, DeviceType, GetDeviceSummariesInput } from "./schemas.js";

export type { DeviceStatus, DeviceType, GetDeviceSummariesInput };

export type DeviceSummary = {
  deviceId: string;
  buildingId: string;
  name: string;
  type: DeviceType;
  status: DeviceStatus;
  latestValue?: number;
  latestUnit?: string;
  latestTimestamp?: string;
};

export type DeviceStatusCounts = {
  total: number;
  ok: number;
  stale: number;
  offline: number;
};

export type DeviceStatusResult = {
  devices: DeviceSummary[];
  counts: DeviceStatusCounts;
};
