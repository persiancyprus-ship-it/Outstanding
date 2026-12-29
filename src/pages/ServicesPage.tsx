import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { EditableText } from "../components/EditableText";
import { FaqAccordion } from "../components/FaqAccordion";
import { ScrollReveal } from "../components/ScrollReveal";
import { SERVICE_OFFERINGS, SERVICES_PAGE_COPY, WHY_CHOOSE_US } from "../data/pages";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";

export function ServicesPage() {
  const { t, lang, isRTL } = useI18n();
  const copy = SERVICES_PAGE_COPY[lang];
  const DirArrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-[#0B0D10] pt-28 pb-20 sm:pt-32">
      {/* Header */}
      <section className="relative border-b border-white/10 pb-14">
        <div className="absolute inset-0 bg-dot-grid-subtle opacity-40 pointer-events-none" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
            <EditableText
              cmsKey={`${lang}:servicesPage.kicker`}
              fallback={t.servicesPage.kicker}
              label="Services Page Kicker"
            />
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-medium text-[#F8F6F2] sm:text-5xl">
            <EditableText
              cmsKey={`${lang}:servicesPage.title`}
              fallback={copy.title}
              label="Services Page Title"
            />
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#E4C77C]/90">
            <EditableText
              cmsKey={`${lang}:servicesPage.subtitle`}
              fallback={copy.subtitle}
              label="Services Page Subtitle"
            />
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#F8F6F2]/75 sm:text-base">
            <EditableText
              cmsKey={`${lang}:servicesPage.intro`}
              fallback={copy.intro}
              label="Services Page Intro"
              multiline
            />
          </p>
        </div>
      </section>

      {/* Architectural Service Cards */}
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {SERVICE_OFFERINGS.map((service, idx) => {
            const title =
              lang === "ar" ? service.arTitle : lang === "fa" ? service.faTitle : service.enTitle;
            const summary =
              lang === "ar"
                ? service.arSummary
                : lang === "fa"
                  ? service.faSummary
                  : service.enSummary;
            const highlights =
              lang === "ar"
                ? service.arHighlights
                : lang === "fa"
                  ? service.faHighlights
                  : service.enHighlights;

            return (
              <ScrollReveal key={service.id} delay={(idx % 4) * 50}>
                <article className="lux-card flex h-full flex-col overflow-hidden border border-white/10 bg-[#14171D] hover:border-[#C8A24A]/55">
                  <div className="aspect-[16/9] w-full overflow-hidden">
                    <ArchitecturalImage
                      src={service.previewImage}
                      alt={title}
                      fallbackLabel={title}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.06]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <h2 className="font-editorial text-2xl font-medium text-[#F8F6F2]">
                          <EditableText
                            cmsKey={`${lang}:service.${service.id}.title`}
                            fallback={title}
                            label={`Service Title: ${title}`}
                          />
                        </h2>
                        <span className="font-editorial text-sm tabular-nums text-[#E4C77C]/80">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#F8F6F2]/75">
                        <EditableText
                          cmsKey={`${lang}:service.${service.id}.summary`}
                          fallback={summary}
                          label={`Service Summary: ${title}`}
                          multiline
                        />
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs text-[#F8F6F2]/70 sm:text-sm">
                        {highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1 w-1 shrink-0 bg-[#C8A24A]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/10 pt-4">
                    {service.categoryKey ? (
                      <Link
                        to={`/projects?category=${service.categoryKey}`}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-[#E4C77C] transition-colors hover:text-[#F8F6F2] sm:text-sm"
                      >
                        <span>{t.servicesPage.exploreLink}</span>
                        <DirArrow className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    ) : null}
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-xs font-medium text-[#F8F6F2]/75 transition-colors hover:text-[#E4C77C] sm:text-sm"
                    >
                      <span>{t.servicesPage.inquireLink}</span>
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
            );
          })}
        </div>

        {/* Why Choosing Our Services? */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <p className="text-xs font-medium tracking-[0.14em] text-[#E4C77C]">
            {lang === "ar"
              ? "لماذا تختار خدماتنا؟"
              : lang === "fa"
                ? "چرا خدمات ما را انتخاب کنید؟"
                : "Why Choosing Our Services?"}
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US[lang].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 border border-white/10 bg-[#14171D] p-5 text-sm text-[#F8F6F2]/85"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#E4C77C]" aria-hidden="true" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-20 border-t border-white/10 pt-14">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium tracking-[0.12em] text-[#E4C77C]">
                {lang === "ar"
                  ? "الأسئلة الشائعة"
                  : lang === "fa"
                    ? "پرسش‌های متداول"
                    : "Frequently Asked Questions"}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F8F6F2]">
                {lang === "ar"
                  ? "إجابات واضحة حول التكلفة والمدة"
                  : lang === "fa"
                    ? "پاسخ شفاف درباره هزینه و زمان‌بندی"
                    : "Cost, Timeline & Warranty Details"}
              </h2>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
