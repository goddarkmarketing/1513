import { describe, expect, it } from "vitest";
import {
  digitsOnly,
  OFFICIAL_LINE_QR_SRC,
  OFFICIAL_WHATSAPP_LOCAL,
  OFFICIAL_WHATSAPP_QR_SRC,
  telHref,
  whatsappHref,
} from "@/lib/contact-links";

describe("contact-links", () => {
  it("normalizes Thai local numbers for tel and WhatsApp", () => {
    expect(digitsOnly("062-6168861")).toBe("0626168861");
    expect(telHref("062-6168861")).toBe("tel:+66626168861");
    expect(whatsappHref("+66 62 616 8861")).toBe("https://wa.me/66626168861");
  });

  it("uses the official WhatsApp and LINE QR assets", () => {
    expect(OFFICIAL_WHATSAPP_LOCAL).toBe("0626168861");
    expect(OFFICIAL_WHATSAPP_QR_SRC).toBe("/contact/whatsapp-qr.png");
    expect(OFFICIAL_LINE_QR_SRC).toBe("/contact/line-qr.png");
    expect(whatsappHref()).toBe("https://wa.me/66626168861");
  });
});
