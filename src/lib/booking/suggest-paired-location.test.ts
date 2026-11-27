import { describe, expect, it } from "vitest";
import { suggestPairedLocation } from "@/lib/booking/suggest-paired-location";

describe("suggestPairedLocation", () => {
  it("suggests Patong when Phuket Airport is selected alone", () => {
    expect(suggestPairedLocation("phuket-airport", "")).toBe("patong-beach");
  });

  it("keeps a priced pair unchanged", () => {
    expect(suggestPairedLocation("phuket-airport", "patong-beach")).toBeNull();
  });
});
