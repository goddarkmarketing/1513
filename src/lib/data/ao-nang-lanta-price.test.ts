import { describe, expect, it } from "vitest";
import { getOfficialVehiclePrice } from "@/lib/data/pricing";
import { getOfficialRoute } from "@/lib/data/transfer-routes";

describe("legacy Krabi Links routes removed", () => {
  it("no longer keeps Ao Nang ↔ Koh Lanta as an official tariff", () => {
    expect(getOfficialRoute("ao-nang-beach", "koh-lanta-z1")).toBeUndefined();
    expect(getOfficialVehiclePrice("ao-nang-beach", "koh-lanta-z1", "ECO")).toBeNull();
  });
});
