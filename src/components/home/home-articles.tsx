"use client";

import { PublicImage } from "@/components/shared/public-image";
import { Link } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { articles } from "@/lib/data/articles";
import { useArticleCopy } from "@/lib/article-i18n";
import { getDateLocale } from "@/i18n/locales";

export function HomeArticles() {
  const t = useTranslations("Home");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const { localize } = useArticleCopy();
  const items = articles.slice(0, 6).map(localize);
  const [lead, ...rest] = items;
  if (!lead) return null;

  const dateLabel = (iso: string) =>
    new Date(iso).toLocaleDateString(getDateLocale(locale), {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <section className="bg-white text-[#101828]">
      <div className="mx-auto max-w-[1280px] px-5 py-14 lg:px-8 lg:py-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold tracking-tight lg:text-4xl">
            {t("articlesTitle")}
          </h2>
          <Link
            href="/articles"
            className="text-sm font-semibold text-[#1B66C9] transition-colors duration-200 hover:text-[#1557B0]"
          >
            {tc("allArticles")}
          </Link>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-6">
          <Link
            href={`/articles/${lead.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E8EDF3] bg-white shadow-[0_12px_32px_-20px_rgba(16,24,40,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(27,102,201,0.35)] motion-reduce:hover:translate-y-0"
          >
            <span className="relative block aspect-[16/10] overflow-hidden bg-[#F4F8FC]">
              <PublicImage
                src={lead.coverImage}
                alt=""
                fill
                className="object-cover object-center transition duration-300 motion-safe:group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </span>
            <span className="flex flex-1 flex-col p-5">
              <span className="text-xs font-medium tracking-wide text-[#1B66C9] uppercase">
                {lead.categoryLabel}
              </span>
              <span className="mt-2 text-2xl font-semibold leading-snug tracking-tight text-[#101828]">
                {lead.title}
              </span>
              <span className="mt-2 text-sm text-[#667085]">{dateLabel(lead.publishedAt)}</span>
              <span className="mt-3 text-[15px] leading-relaxed text-[#667085]">
                {lead.excerpt}
              </span>
            </span>
          </Link>

          <div className="flex flex-col gap-4">
            {rest.map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="group grid grid-cols-[7.5rem_1fr] gap-4 overflow-hidden rounded-2xl border border-[#E8EDF3] bg-white p-3 shadow-[0_8px_24px_-18px_rgba(16,24,40,0.35)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-18px_rgba(27,102,201,0.3)] motion-reduce:hover:translate-y-0"
              >
                <span className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F4F8FC]">
                  <PublicImage
                    src={article.coverImage}
                    alt=""
                    fill
                    className="object-cover transition duration-300 motion-safe:group-hover:scale-[1.03]"
                    sizes="140px"
                  />
                </span>
                <span className="flex min-w-0 flex-col justify-center py-1 pr-1">
                  <span className="text-xs font-medium tracking-wide text-[#1B66C9] uppercase">
                    {article.categoryLabel}
                  </span>
                  <span className="mt-1 line-clamp-2 text-base font-semibold leading-snug text-[#101828]">
                    {article.title}
                  </span>
                  <span className="mt-1 text-sm text-[#667085]">
                    {dateLabel(article.publishedAt)}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
