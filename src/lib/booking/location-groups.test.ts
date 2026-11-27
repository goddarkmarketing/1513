import { describe, expect, it } from "vitest";
import { locations } from "@/lib/data/locations";
import { groupLocations } from "@/lib/booking/location-groups";
import { set1RouteLabel } from "@/lib/data/set1-place-names";

const getName = (loc: { name: string }) => loc.name;

describe("groupLocations priced drop-off list", () => {
  it("shows Phuket tariff destinations when searching without hotels", () => {
    const groups = groupLocations(locations, "dropoff", {
      tariffScope: "set1",
      query: "",
      getName,
    });
    const ids = groups.flatMap((g) => g.locations.map((l) => l.id));
    expect(ids).toContain("phuket-airport");
    expect(ids).toContain("patong-beach");
    expect(ids).toContain("ao-nang-beach");
    expect(ids).toContain("bangkok");
    expect(ids.some((id) => id.includes("centara"))).toBe(false);
  });

  it("lists hotels in the booking dropdown", () => {
    const groups = groupLocations(locations, "dropoff", {
      includeHotels: true,
      query: "",
      getName,
    });
    const hotel = groups.find((group) => group.type === "hotel");
    expect(hotel?.locations.some((loc) => loc.id.includes("centara"))).toBe(
      true
    );
  });

  it("finds Phuket Airport from a short query", () => {
    const ids = groupLocations(locations, "pickup", {
      tariffScope: "set1",
      query: "Phuket Airport",
      getName,
    }).flatMap((g) => g.locations.map((l) => l.id));
    expect(ids).toContain("phuket-airport");
  });

  it("keeps sheet labels for remaining Krabi place names", () => {
    expect(set1RouteLabel("krabi-town", "en")).toBe(
      "Krabi Airport ↔ Krabi Town"
    );
    expect(set1RouteLabel("krabi-town", "th")).toBe(
      "สนามบินกระบี่ ↔ ตัวเมืองกระบี่"
    );
  });
});
