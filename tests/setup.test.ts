import seed from "../data/seed.json" with { type: "json" };

import { DataSetSchema } from "../src/domain/schemas.js";
import { createTestStore } from "./helpers.js";
import { createDeviceStatusService } from "../src/services/device-status.service.js";

describe("setup", () => {
  it("has valid seed data", () => {
    expect(() => DataSetSchema.parse(seed)).not.toThrow();
  });

  it("can load data through the file store", async () => {
    const { store, cleanup } = await createTestStore();

    try {
      const data = await store.load();
      expect(data.tenants.map((tenant) => tenant.id)).toContain("t-acme");
      expect(data.devices.length).toBeGreaterThan(0);
      expect(data.readings.length).toBeGreaterThan(0);
    } finally {
      await cleanup();
    }
  });

  it("can create the service", async () => {
    const { store, cleanup } = await createTestStore();

    try {
      const service = createDeviceStatusService(store);
      expect(service.getDeviceSummaries).toEqual(expect.any(Function));
    } finally {
      await cleanup();
    }
  });
});
