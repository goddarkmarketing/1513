"use client";

import type { FormEvent } from "react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function HomeContactForm() {
  const t = useTranslations("Contact");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    toast.success(t("toastOk"));
    event.currentTarget.reset();
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-[0_12px_32px_-24px_rgba(16,24,40,0.45)] sm:p-6">
      <div className="mb-5">
        <h3 className="text-xl font-semibold tracking-tight text-[#101828]">
          {t("sendTitle")}
        </h3>
        <p className="mt-1 text-sm text-[#667085]">{t("sendSubtitle")}</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="home-contact-name">{t("name")}</Label>
            <Input
              id="home-contact-name"
              name="name"
              required
              placeholder={t("phName")}
              className="h-11 px-3"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="home-contact-email">{t("email")}</Label>
            <Input
              id="home-contact-email"
              name="email"
              type="email"
              required
              placeholder={t("phEmail")}
              className="h-11 px-3"
            />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="home-contact-subject">{t("subject")}</Label>
          <Input
            id="home-contact-subject"
            name="subject"
            required
            placeholder={t("phSubject")}
            className="h-11 px-3"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="home-contact-message">{t("message")}</Label>
          <Textarea
            id="home-contact-message"
            name="message"
            required
            rows={4}
            placeholder={t("phMessage")}
            className="min-h-24 px-3 py-2.5"
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-blue-gradient px-4 text-sm font-semibold text-white shadow-sm shadow-[#1B66C9]/25 transition-[filter] duration-200 hover:brightness-105"
        >
          {t("send")}
        </button>
      </form>
    </div>
  );
}
