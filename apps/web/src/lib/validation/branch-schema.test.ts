import { describe, expect, it } from "vitest";

import { branchSchema, createBranchPayloadSchema } from "./branch-schema";

describe("branch schema", () => {
  it("normalizes a valid manually located branch", () => {
    const result = branchSchema.parse({
      code: "ruh-01",
      name: " Riyadh Main ",
      saudi_short_address: "",
      full_address: "King Fahd Road",
      latitude: "24.7136",
      longitude: "46.6753",
      geofence_radius_m: "125",
      timezone: "Asia/Riyadh",
      is_active: "true",
    });
    expect(result).toMatchObject({ code: "RUH-01", latitude: 24.7136, geofence_radius_m: 125 });
    expect(result.saudi_short_address).toBeNull();
  });

  it("rejects unsafe geofence and coordinate values", () => {
    const result = branchSchema.safeParse({
      code: "RUH",
      name: "Riyadh",
      saudi_short_address: "",
      full_address: "Address",
      latitude: "100",
      longitude: "46",
      geofence_radius_m: "5",
      timezone: "Asia/Riyadh",
    });
    expect(result.success).toBe(false);
  });

  it("omits update-only fields from branch creation requests", () => {
    const payload = createBranchPayloadSchema.parse({
      code: "RUH", name: "Riyadh", saudi_short_address: null,
      full_address: "King Fahd Road", latitude: 24.7, longitude: 46.6,
      geofence_radius_m: 100, timezone: "Asia/Riyadh", is_active: false,
    });
    expect(payload).not.toHaveProperty("is_active");
    expect(payload.code).toBe("RUH");
  });
});
