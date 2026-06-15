import { z } from "zod";

export const RoleSchema = z.enum(["admin", "viewer"]);
export const DeviceTypeSchema = z.enum(["temperature", "water", "door"]);
export const DeviceStatusSchema = z.enum(["ok", "stale", "offline"]);

export const TenantSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1)
});

export const TenantMembershipSchema = z.object({
  tenantId: z.string().min(1),
  role: RoleSchema,
  buildingIds: z.array(z.string().min(1)).optional()
});

export const UserSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  memberships: z.array(TenantMembershipSchema)
});

export const BuildingSchema = z.object({
  id: z.string().min(1),
  tenantId: z.string().min(1),
  name: z.string().min(1)
});

export const DeviceSchema = z.object({
  id: z.string().min(1),
  tenantId: z.string().min(1),
  buildingId: z.string().min(1),
  name: z.string().min(1),
  type: DeviceTypeSchema,
  active: z.boolean()
});

export const ReadingSchema = z.object({
  tenantId: z.string().min(1),
  deviceId: z.string().min(1),
  value: z.number(),
  unit: z.string().min(1),
  timestamp: z.string().datetime()
});

export const DataSetSchema = z.object({
  tenants: z.array(TenantSchema),
  users: z.array(UserSchema),
  buildings: z.array(BuildingSchema),
  devices: z.array(DeviceSchema),
  readings: z.array(ReadingSchema)
});

export const GetDeviceSummariesInputSchema = z.object({
  userId: z.string().min(1),
  tenantId: z.string().min(1),
  now: z.date()
});

export type Role = z.infer<typeof RoleSchema>;
export type DeviceType = z.infer<typeof DeviceTypeSchema>;
export type DeviceStatus = z.infer<typeof DeviceStatusSchema>;
export type Tenant = z.infer<typeof TenantSchema>;
export type TenantMembership = z.infer<typeof TenantMembershipSchema>;
export type User = z.infer<typeof UserSchema>;
export type Building = z.infer<typeof BuildingSchema>;
export type Device = z.infer<typeof DeviceSchema>;
export type Reading = z.infer<typeof ReadingSchema>;
export type DataSet = z.infer<typeof DataSetSchema>;
export type GetDeviceSummariesInput = z.infer<typeof GetDeviceSummariesInputSchema>;
