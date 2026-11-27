import { describe, expect, it } from "vitest";
import { calculatePrice, quoteCharter } from "@/lib/data/pricing";

describe("official Phuket tariff prices", () => {
  it("uses the Phuket airport beach sheet", () => {
    expect(calculatePrice("phuket-airport", "laguna-phuket", "ECO").totalPrice).toBe(600);
    expect(calculatePrice("phuket-airport", "laguna-phuket", "SUV").totalPrice).toBe(800);
    expect(calculatePrice("phuket-airport", "laguna-phuket", "VAN").totalPrice).toBe(1000);
    expect(calculatePrice("kamala-beach", "phuket-airport", "ECO").totalPrice).toBe(600);
    expect(calculatePrice("phuket-airport", "patong-beach", "ECO").totalPrice).toBe(800);
    expect(calculatePrice("phuket-airport", "karon-beach", "SUV").totalPrice).toBe(1100);
    expect(calculatePrice("phuket-airport", "kata-beach", "VAN").totalPrice).toBe(1300);
    expect(calculatePrice("phuket-airport", "rawai-beach", "ECO").totalPrice).toBe(1000);
  });

  it("uses Phuket long-haul fares from every Phuket origin", () => {
    expect(calculatePrice("phuket-town", "khao-lak-z1", "ECO").totalPrice).toBe(2500);
    expect(calculatePrice("phuket-airport", "khao-sok", "SUV").totalPrice).toBe(3200);
    expect(calculatePrice("patong-beach", "ao-nang-beach", "VAN").totalPrice).toBe(4500);
    expect(calculatePrice("phuket-airport", "ranong-town", "ECO").totalPrice).toBe(6000);
    expect(calculatePrice("bangkok", "phuket-town", "SUV").totalPrice).toBe(15000);
    expect(calculatePrice("hat-yai-town", "phuket-airport", "VAN").totalPrice).toBe(8500);
    expect(calculatePrice("donsak-pier", "phuket-airport", "ECO").totalPrice).toBe(5000);
    expect(calculatePrice("kbv-airport", "phuket-airport", "ECO").totalPrice).toBe(3200);
  });

  it("does not keep old Krabi Links local airport fares", () => {
    const quote = calculatePrice("kbv-airport", "krabi-town", "ECO");
    expect(quote.isOfficial).toBe(false);
    expect(quote.totalPrice).not.toBe(400);
  });

  it("uses the latest charter sheet", () => {
    expect(
      quoteCharter("hourly", "ECO", { daily: 2800, hourly: 300, hourlyMinHours: 3 })
    ).toBe(900);
    expect(
      quoteCharter("hourly", "SUV", { daily: 2800, hourly: 300, hourlyMinHours: 3 })
    ).toBe(1200);
    expect(
      quoteCharter("hourly", "VAN", { daily: 2800, hourly: 300, hourlyMinHours: 3 })
    ).toBe(1500);
    expect(
      quoteCharter("daily", "ECO", { daily: 2800, hourly: 300, hourlyMinHours: 3 })
    ).toBe(2800);
    expect(
      quoteCharter("daily", "SUV", { daily: 2800, hourly: 300, hourlyMinHours: 3 })
    ).toBe(3000);
    expect(
      quoteCharter("daily", "VAN", { daily: 2800, hourly: 300, hourlyMinHours: 3 })
    ).toBe(3500);
  });
});
