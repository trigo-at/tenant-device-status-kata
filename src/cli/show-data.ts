import { createFileStore } from "../repositories/file-store.js";

const data = await createFileStore().load();

console.log(JSON.stringify({
  tenants: data.tenants.map((tenant) => ({ id: tenant.id, name: tenant.name })),
  users: data.users.map((user) => ({ id: user.id, memberships: user.memberships })),
  buildings: data.buildings.map((building) => ({ id: building.id, tenantId: building.tenantId, name: building.name })),
  devices: data.devices.map((device) => ({
    id: device.id,
    tenantId: device.tenantId,
    buildingId: device.buildingId,
    name: device.name,
    type: device.type,
    active: device.active
  })),
  readingsCount: data.readings.length
}, null, 2));
