"use client";

import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "sonner";
import { PageHeader } from "@/components/shared/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSiteContact } from "@/lib/admin/settings-store";
import {
  OFFICIAL_LINE_QR_SRC,
  OFFICIAL_WHATSAPP_QR_SRC,
  telHref,
  whatsappHref,
} from "@/lib/contact-links";
import { assetPath } from "@/lib/utils";

export default function ContactPage() {
  const t = useTranslations("Contact");
  const site = useSiteContact();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    toast.success(t("toastOk"));
  };

  return (
    <>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-2 lg:px-8">
        <Card>
          <CardHeader>
            <CardTitle>{t("sendTitle")}</CardTitle>
            <CardDescription>{t("sendSubtitle")}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="contact-name">{t("name")}</Label>
                  <Input
                    id="contact-name"
                    required
                    placeholder={t("phName")}
                    className="h-11 px-3"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="contact-email">{t("email")}</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    required
                    placeholder={t("phEmail")}
                    className="h-11 px-3"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-subject">{t("subject")}</Label>
                <Input
                  id="contact-subject"
                  required
                  placeholder={t("phSubject")}
                  className="h-11 px-3"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact-message">{t("message")}</Label>
                <Textarea
                  id="contact-message"
                  required
                  rows={5}
                  placeholder={t("phMessage")}
                  className="min-h-28 px-3 py-2.5"
                />
              </div>
              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-blue-gradient px-4 text-sm font-semibold text-white shadow-sm shadow-[#1B66C9]/25 transition-[filter] duration-200 hover:brightness-105"
              >
                {t("send")}
              </button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t("getInTouch")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">{t("phone")}</p>
                  <a
                    href={telHref(site.phone)}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">{t("email")}</p>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">{t("whatsapp")}</p>
                  <a
                    href={whatsappHref(site.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground"
                  >
                    {site.whatsapp}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 text-primary" />
                <div>
                  <p className="font-medium">{t("address")}</p>
                  <p className="text-muted-foreground">{site.address}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("lineTitle")}</CardTitle>
              <CardDescription>{t("lineSubtitle")}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap items-start gap-4">
              <a
                href={whatsappHref(site.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="overflow-hidden rounded-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(OFFICIAL_WHATSAPP_QR_SRC)}
                  alt={t("whatsapp")}
                  width={192}
                  height={208}
                  className="h-48 w-auto object-contain"
                />
              </a>
              <span className="overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(OFFICIAL_LINE_QR_SRC)}
                  alt={t("lineTitle")}
                  width={192}
                  height={208}
                  className="h-48 w-auto object-contain"
                />
              </span>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t("facebookTitle")}</CardTitle>
              <CardDescription>{t("facebookSubtitle")}</CardDescription>
            </CardHeader>
            <CardContent>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="break-all text-sm font-medium text-primary underline-offset-2 hover:underline"
              >
                {site.facebook}
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
