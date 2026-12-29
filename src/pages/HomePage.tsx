import { ArrowLeft, ArrowRight, Box, Calculator, ImagePlus, Quote } from "lucide-react";
import { useEffect, useState } from "react";
import { STUDIO_MEDIA } from "../assets";
import { AmbientCard } from "../components/AmbientCard";
import { AnimatedCounter } from "../components/AnimatedCounter";
import { ArchitecturalImage } from "../components/ArchitecturalImage";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { WhatsAppLogo } from "../components/BrandIcons";
import { CompanyProfileButton } from "../components/CompanyProfileButton";
import { EditableText } from "../components/EditableText";
import { FaqAccordion } from "../components/FaqAccordion";
import { InteractiveHotspotImage } from "../components/InteractiveHotspotImage";
import { MuscatProjectMap } from "../components/MuscatProjectMap";
import { ProjectCard } from "../components/ProjectCard";
import { QuoteEstimator } from "../components/QuoteEstimator";
import { ScrollReveal } from "../components/ScrollReveal";
import { SketchRevealCard } from "../components/SketchRevealCard";
import { buildWhatsAppUrl } from "../config";
import { CO_FOUNDERS, TESTIMONIALS } from "../data/pages";
import { getProjectsByLang } from "../data/projects";
import { HOTSPOT_SHOWCASE_SCENES } from "../data/showroomExtras";
import { DOOR_FINISHES, STUDIO_COPY } from "../data/studioCatalog";
import { CATEGORY_LIST, COMPANY_STATS } from "../data/translations";
import { useCms } from "../lib/cms";
import { useI18n } from "../lib/i18n";
import { Link } from "../lib/router";

const HERO_IMAGE = STUDIO_MEDIA.heroMuscatSunset;
const PROCESS_IMAGES = [
  STUDIO_MEDIA.entranceLuxury,
  STUDIO_MEDIA.craftDetail,
  STUDIO_MEDIA.closetLuxury,
  STUDIO_MEDIA.heroMuscatSunset,
];

function CrosshairCorners() {
  return (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -start-2 font-mono text-[11px] leading-none text-[#E8CC7D]/45"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 -end-2 font-mono text-[11px] leading-none text-[#E8CC7D]/45"
      >
        +
      </span>
    </>
  );
}

export function HomePage() {
  const { t, lang, isRTL } = useI18n();
  const {
    adminMode,
    getImage,
    openImageEditor,
    applyProjectOverrides,
    applyCategoryOverrides,
  } = useCms();
  const [parallaxY, setParallaxY] = useState(0);
  const [hotspotSceneId, setHotspotSceneId] = useState<string>(HOTSPOT_SHOWCASE_SCENES[0].id);

  const projects = applyProjectOverrides(getProjectsByLang(lang), lang);
  const categories = applyCategoryOverrides(CATEGORY_LIST);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);
  const activeHotspotScene =
    HOTSPOT_SHOWCASE_SCENES.find((s) => s.id === hotspotSceneId) ?? HOTSPOT_SHOWCASE_SCENES[0];

  const DirArrow = isRTL ? ArrowLeft : ArrowRight;

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setParallaxY(Math.min(window.scrollY * 0.2, 130));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const waHref = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً فن التصميم المتميّز، أرغب في حجز استشارة تصميم داخلي لمشروعي في مسقط."
      : lang === "fa"
        ? "سلام هنر طراحی متمایز، مایل به رزرو مشاوره طراحی داخلی برای پروژه‌ام در مسقط هستم."
        : "Hello Outstanding Design Art, I would like to book an interior design consultation in Muscat."
  );

  return (
    <div className="bg-[#090A0D] text-[#F5F2EB]">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="relative flex min-h-[95vh] items-center overflow-hidden bg-[#090A0D] pt-28 pb-20 sm:pt-32">
        {/* Parallax architectural backdrop */}
        <div
          className="absolute inset-0 will-change-transform"
          style={{ transform: `translate3d(0, ${parallaxY}px, 0)` }}
        >
          <ArchitecturalImage
            src={HERO_IMAGE}
            alt={t.brand}
            className="h-full w-full"
            imgClassName="animate-hero-slow opacity-75"
            loading="eager"
          />
        </div>

        {/* Contrast scrims, architectural dot-grid & warm-gold radial ambient light */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#090A0D]/78 via-[#090A0D]/42 to-[#090A0D]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#090A0D]/82 via-[#090A0D]/36 to-transparent rtl:bg-gradient-to-l" />
        <div className="pointer-events-none absolute inset-0 bg-dot-grid opacity-30" />
        <div
          className="pointer-events-none absolute -top-24 start-1/4 h-[460px] w-[460px] rounded-full blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.2), transparent 70%)" }}
        />

        {/* Periodic silky champagne light sheen */}
        <div className="hero-light-sweep" aria-hidden="true" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            {/* Editorial Headline Column */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.22em] sm:text-xs">
                <EditableText
                  cmsKey={`${lang}:hero.kicker`}
                  fallback={t.hero.kicker}
                  label="Hero Kicker"
                />
              </p>

              <h1
                className="font-editorial mt-5 font-medium leading-[1.03] text-[#F5F2EB]"
                style={{
                  fontSize: "clamp(2.85rem, 6vw, 5.1rem)",
                  textWrap: "balance",
                }}
              >
                {lang === "en" ? (
                  <>
                    <EditableText cmsKey="en:hero.titleLead" fallback="Modern" label="Hero Title Lead" />{" "}
                    <span className="italic font-normal text-[#E8CC7D]">
                      <EditableText cmsKey="en:hero.titleAccent" fallback="Space" label="Hero Title Accent" />
                    </span>{" "}
                    <EditableText cmsKey="en:hero.titleEnd" fallback="Styling" label="Hero Title End" />
                  </>
                ) : lang === "ar" ? (
                  <>
                    <EditableText
                      cmsKey="ar:hero.titleLead"
                      fallback="تنسيق المساحات"
                      label="عنوان البطل"
                    />{" "}
                    <span className="text-[#E8CC7D]">
                      <EditableText
                        cmsKey="ar:hero.titleAccent"
                        fallback="الحديثة"
                        label="الكلمة المميزة"
                      />
                    </span>
                  </>
                ) : (
                  <>
                    <EditableText cmsKey="fa:hero.titleLead" fallback="چیدمان" label="تیتر اول" />{" "}
                    <span className="text-[#E8CC7D]">
                      <EditableText cmsKey="fa:hero.titleAccent" fallback="مدرن" label="کلمه طلایی" />
                    </span>{" "}
                    <EditableText cmsKey="fa:hero.titleEnd" fallback="فضا" label="ادامه تیتر" />
                  </>
                )}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F2EB]/80 sm:text-lg">
                <EditableText
                  cmsKey={`${lang}:hero.subheadline`}
                  fallback={t.hero.subheadline}
                  label="Hero Subheadline"
                  multiline
                />
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/projects"
                  className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
                >
                  <EditableText
                    cmsKey={`${lang}:hero.primaryCta`}
                    fallback={t.hero.primaryCta}
                    label="Hero Primary CTA"
                  />
                  <DirArrow className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href="#estimator"
                  className="lux-btn-outline inline-flex h-12 items-center gap-2 rounded-full border border-white/25 bg-[#090A0D]/55 px-6 text-sm font-medium text-[#F5F2EB] backdrop-blur-md hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
                >
                  <Calculator className="h-4 w-4 text-[#E8CC7D]" aria-hidden="true" />
                  <EditableText
                    cmsKey={`${lang}:hero.estimatorCta`}
                    fallback={
                      lang === "ar"
                        ? "تقدير التكلفة"
                        : lang === "fa"
                          ? "برآورد آنلاین قیمت"
                          : "OMR Estimator"
                    }
                    label="Hero Estimator CTA"
                  />
                </a>
              </div>
            </div>

            {/* Crisp Floating Project Preview Cards (Desktop Showcase) */}
            <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
              <div className="grid w-full max-w-sm grid-cols-2 gap-4">
                <Link
                  to="/projects?category=kitchen-cabinets"
                  className="lux-card group relative -mt-8 block aspect-[4/5] border border-white/15 bg-[#121418]/90 p-1.5 backdrop-blur-md"
                >
                  <ArchitecturalImage
                    src={STUDIO_MEDIA.kitchenLuxury}
                    alt={lang === "ar" ? "خزائن المطبخ" : lang === "fa" ? "کابینت آشپزخانه" : "Kitchen Cabinets"}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-x-1.5 bottom-1.5 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/40 to-transparent p-3">
                    <p className="text-[10px] font-semibold text-[#E8CC7D]">
                      {lang === "ar" ? "السيب" : lang === "fa" ? "السیب" : "Al Seeb"}
                    </p>
                    <p className="font-editorial text-base font-medium text-[#F5F2EB]">
                      {lang === "ar" ? "المطابخ" : lang === "fa" ? "آشپزخانه" : "Kitchens"}
                    </p>
                  </div>
                </Link>

                <Link
                  to="/projects?category=dressing-room"
                  className="lux-card group relative mt-8 block aspect-[4/5] border border-[#D4AF37]/35 bg-[#121418]/90 p-1.5 backdrop-blur-md"
                >
                  <ArchitecturalImage
                    src={STUDIO_MEDIA.dressingSuite}
                    alt={lang === "ar" ? "غرف الملابس" : lang === "fa" ? "اتاق لباس" : "Dressing Room"}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                  />
                  <div className="pointer-events-none absolute inset-x-1.5 bottom-1.5 bg-gradient-to-t from-[#090A0D]/90 via-[#090A0D]/40 to-transparent p-3">
                    <p className="text-[10px] font-semibold text-[#E8CC7D]">
                      {lang === "ar" ? "العذيبة" : lang === "fa" ? "العذیبه" : "Azaiba"}
                    </p>
                    <p className="font-editorial text-base font-medium text-[#F5F2EB]">
                      {lang === "ar" ? "غرف الملابس" : lang === "fa" ? "دریسینگ روم" : "Dressing Suites"}
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Sleek vertical scroll indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex"
        >
          <div className="relative h-12 w-px overflow-hidden bg-white/15">
            <div className="animate-scroll-line absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-[#E8CC7D] to-transparent" />
          </div>
        </div>
      </section>

      {/* 2. Asymmetric Dark Bento Grid — Best Facts & Craftsmanship */}
      <section className="relative border-t border-white/10 bg-[#121418] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-45" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Anchor Legacy Bento Tile */}
            <ScrollReveal className="lg:col-span-5">
              <AmbientCard className="relative flex h-full flex-col justify-between border border-[#D4AF37]/30 bg-[#090A0D] p-8 sm:p-10">
                <CrosshairCorners />
                <div>
                  <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                    <EditableText
                      cmsKey={`${lang}:stats.kicker`}
                      fallback={t.stats.kicker}
                      label="Stats Kicker"
                    />
                  </p>
                  <h2
                    className="font-editorial mt-3 text-3xl font-medium text-[#F5F2EB] sm:text-4xl"
                    style={{ textWrap: "balance" }}
                  >
                    <EditableText
                      cmsKey={`${lang}:stats.heading`}
                      fallback={t.stats.heading}
                      label="Stats Heading"
                    />
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/72 sm:text-base">
                    <EditableText
                      cmsKey={`${lang}:stats.description`}
                      fallback={t.stats.description}
                      label="Stats Description"
                      multiline
                    />
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 text-xs text-[#E8CC7D]/90">
                  <span>{t.locationLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{t.establishedLabel}</span>
                </div>
              </AmbientCard>
            </ScrollReveal>

            {/* 4 Animated Stat Bento Tiles */}
            <div className="grid grid-cols-2 gap-5 lg:col-span-7">
              {COMPANY_STATS.map((stat, idx) => (
                <ScrollReveal key={stat.key} delay={idx * 65}>
                  <AmbientCard className="relative flex h-full flex-col justify-between border border-white/10 bg-[#090A0D]/80 p-6 sm:p-8">
                    <span className="font-editorial text-xs tabular-nums text-[#E8CC7D]/60">
                      0{idx + 1}
                    </span>
                    <div className="mt-6">
                      <p className="font-editorial text-4xl font-semibold tabular-nums text-[#E8CC7D] sm:text-6xl">
                        <AnimatedCounter
                          target={stat.target}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      </p>
                      <p className="mt-2 text-xs text-[#F5F2EB]/75 sm:text-sm">
                        <EditableText
                          cmsKey={`${lang}:stat.${stat.key}`}
                          fallback={
                            lang === "ar"
                              ? stat.arLabel
                              : lang === "fa"
                                ? stat.faLabel
                                : stat.enLabel
                          }
                          label={`Stat Label ${stat.key}`}
                        />
                      </p>
                    </div>
                  </AmbientCard>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive "Design vs. Reality" Before & After Comparison Slider */}
      <BeforeAfterSlider />

      {/* 4. Interactive Hotspots Showcase — "Inside Our Craftsmanship" */}
      <section className="relative border-t border-white/10 bg-[#090A0D] py-20 text-[#F5F2EB] sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-45" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.22em]">
                {lang === "ar"
                  ? "داخل حِرفيتنا"
                  : lang === "fa"
                    ? "درون کیفیت ساخت ما"
                    : "Inside Our Craftsmanship"}
              </p>
              <h2
                className="font-editorial mt-2.5 text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
                style={{ textWrap: "balance" }}
              >
                {activeHotspotScene.label[lang]}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/72 sm:text-base">
                {activeHotspotScene.subtitle[lang]}
              </p>
            </div>

            <div className="flex shrink-0 items-center rounded-full border border-white/15 bg-[#121418] p-1">
              {HOTSPOT_SHOWCASE_SCENES.map((scene) => {
                const selected = scene.id === activeHotspotScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setHotspotSceneId(scene.id)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                      selected
                        ? "bg-[#D4AF37] text-[#090A0D]"
                        : "text-[#F5F2EB]/75 hover:text-[#E8CC7D]"
                    }`}
                  >
                    {scene.label[lang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-10 border border-white/10 p-1.5 sm:p-2">
            <CrosshairCorners />
            <InteractiveHotspotImage
              src={activeHotspotScene.image}
              alt={activeHotspotScene.label[lang]}
              hotspots={activeHotspotScene.hotspots}
              className="aspect-[16/10] w-full sm:aspect-[16/9]"
            />
          </div>
        </div>
      </section>

      {/* 5. Featured Services Showcase (8 Real Categories — Editorial Ivory 4x2 Portrait Grid) */}
      <section className="relative border-t border-black/10 bg-[#F5F2EB] py-20 text-[#090A0D] sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.22em]">
                  <EditableText
                    cmsKey={`${lang}:servicesHome.kicker`}
                    fallback={t.servicesHome.kicker}
                    label="Services Kicker"
                  />
                </p>
                <h2 className="font-editorial mt-2.5 text-3xl font-medium tracking-tight text-[#090A0D] sm:text-5xl">
                  <EditableText
                    cmsKey={`${lang}:servicesHome.heading`}
                    fallback={t.servicesHome.heading}
                    label="Services Heading"
                  />
                </h2>
              </div>
              <Link
                to="/services"
                className="lux-btn-outline inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[#090A0D]/25 bg-transparent px-7 text-xs font-semibold text-[#090A0D] transition-colors duration-300 hover:border-[#090A0D] hover:bg-[#090A0D] hover:text-[#F5F2EB] ltr:text-[11px] ltr:uppercase ltr:tracking-[0.16em]"
              >
                <EditableText
                  cmsKey={`${lang}:servicesHome.viewAll`}
                  fallback={t.servicesHome.viewAll}
                  label="Services View All"
                />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat, idx) => {
              const title = lang === "ar" ? cat.ar : lang === "fa" ? cat.fa : cat.en;
              const desc =
                lang === "ar"
                  ? cat.arDescription
                  : lang === "fa"
                    ? cat.faDescription
                    : cat.enDescription;
              const liveCount = projects.filter((p) => p.categoryKey === cat.key).length;
              const displayCount = liveCount || cat.count;
              const countUnit =
                displayCount === 1 ? t.servicesHome.projectSingular : t.servicesHome.projectPlural;

              return (
                <ScrollReveal key={cat.key} delay={idx * 45}>
                  <Link
                    to={`/projects?category=${cat.key}`}
                    className="lux-card group relative block aspect-[4/5] w-full overflow-hidden bg-[#121418]"
                  >
                    <div className="absolute inset-0">
                      <ArchitecturalImage
                        src={cat.previewImage}
                        cmsKey={`category-preview:${cat.key}`}
                        alt={title}
                        fallbackLabel={title}
                        className="h-full w-full"
                        imgClassName="transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.07]"
                      />
                    </div>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090A0D]/86 via-[#090A0D]/25 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] translate-y-6 bg-gradient-to-t from-[#090A0D]/98 via-[#090A0D]/84 to-transparent opacity-0 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-[#E8CC7D]/45" />

                    <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
                      <span className="tabular-nums text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.18em]">
                        {displayCount} {countUnit}
                      </span>
                      <h3 className="font-editorial mt-2 text-2xl font-medium leading-tight text-[#F5F2EB] transition-colors duration-300 group-hover:text-[#E8CC7D]">
                        <EditableText
                          cmsKey={`${lang}:category.${cat.key}.title`}
                          fallback={title}
                          label={`Service Title: ${title}`}
                        />
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#F5F2EB]/85 transition-colors duration-300 group-hover:text-[#F5F2EB] sm:text-[13px]">
                        <EditableText
                          cmsKey={`${lang}:category.${cat.key}.desc`}
                          fallback={desc}
                          label={`Service Desc: ${title}`}
                          multiline
                        />
                      </p>
                    </div>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Recent Projects in Muscat Grid (Deep Obsidian Contrast Band) */}
      <section className="relative border-t border-white/10 bg-[#090A0D] py-20 text-[#F5F2EB] sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-40" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                  <EditableText
                    cmsKey={`${lang}:recentHome.kicker`}
                    fallback={t.recentHome.kicker}
                    label="Recent Projects Kicker"
                  />
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB] sm:text-5xl">
                  <EditableText
                    cmsKey={`${lang}:recentHome.heading`}
                    fallback={t.recentHome.heading}
                    label="Recent Projects Heading"
                  />
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/70 sm:text-base">
                  <EditableText
                    cmsKey={`${lang}:recentHome.description`}
                    fallback={t.recentHome.description}
                    label="Recent Projects Description"
                    multiline
                  />
                </p>
              </div>
              <Link
                to="/projects"
                className="lux-btn-gold inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#D4AF37] px-6 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <EditableText
                  cmsKey={`${lang}:recentHome.viewAll`}
                  fallback={t.recentHome.viewAll}
                  label="Recent Projects CTA"
                />
                <DirArrow className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 60}>
                <ProjectCard project={project} variant="dark" />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Turnkey Execution Process Section (01 to 04) */}
      <section className="relative border-t border-white/10 bg-[#121418] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-0 bg-dot-grid-subtle opacity-45" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                <EditableText
                  cmsKey={`${lang}:process.kicker`}
                  fallback={t.process.kicker}
                  label="Process Kicker"
                />
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB] sm:text-5xl">
                <EditableText
                  cmsKey={`${lang}:process.heading`}
                  fallback={t.process.heading}
                  label="Process Heading"
                />
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F2EB]/70 sm:text-base">
                <EditableText
                  cmsKey={`${lang}:process.description`}
                  fallback={t.process.description}
                  label="Process Description"
                  multiline
                />
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.process.steps.map((step, idx) => (
              <ScrollReveal key={step.number} delay={idx * 70}>
                <SketchRevealCard
                  image={PROCESS_IMAGES[idx % PROCESS_IMAGES.length]}
                  stepIndex={idx}
                  number={step.number}
                  phase={step.phase}
                  title={step.title}
                  description={step.description}
                  hintLabel={
                    lang === "ar"
                      ? "مرّر المؤشر لكشف التنفيذ"
                      : lang === "fa"
                        ? "موس را بکشید تا اجرا نمایان شود"
                        : "Brush to reveal finish"
                  }
                  resetLabel={
                    lang === "ar"
                      ? "إعادة المخطط"
                      : lang === "fa"
                        ? "بازگردانی طرح اولیه"
                        : "Reset sketch"
                  }
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Interactive OMR Budget & Quote Estimator */}
      <QuoteEstimator />

      {/* 9. Co-Founders, Client Testimonials & FAQs */}
      <section className="relative border-t border-white/10 bg-[#121418] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                {lang === "ar"
                  ? "المؤسسون المشاركون"
                  : lang === "fa"
                    ? "هم‌بنیان‌گذاران استودیو"
                    : "Company Co-Founders"}
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB] sm:text-4xl">
                {lang === "ar"
                  ? "قيادة تجمع بين الخبرة الدولية والحِرفية"
                  : lang === "fa"
                    ? "ترکیب تجربه بین‌المللی و مهارت اجرایی"
                    : "Leadership Built on International Experience"}
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {CO_FOUNDERS.map((founder, idx) => {
              const founderName =
                lang === "ar" ? founder.arName : lang === "fa" ? founder.faName : founder.enName;
              const founderRole =
                lang === "ar" ? founder.arRole : lang === "fa" ? founder.faRole : founder.enRole;
              const founderBio =
                lang === "ar" ? founder.arBio : lang === "fa" ? founder.faBio : founder.enBio;
              const avatarSrc = getImage(`founder:${founder.id}`, founder.avatar);
              return (
                <ScrollReveal key={founder.id} delay={idx * 70}>
                  <AmbientCard className="h-full border border-white/10 bg-[#090A0D] p-7">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden border border-[#D4AF37]/55 bg-[#121418] shadow-[0_6px_18px_rgba(0,0,0,0.45)] sm:h-20 sm:w-20">
                        <img
                          src={avatarSrc}
                          alt={founderName}
                          className="h-full w-full object-cover object-top"
                        />
                        {adminMode && (
                          <button
                            type="button"
                            onClick={() =>
                              openImageEditor({
                                key: `founder:${founder.id}`,
                                currentSrc: avatarSrc,
                                label: founderName,
                              })
                            }
                            aria-label={`Edit portrait: ${founderName}`}
                            title="تغییر تصویر / Edit image"
                            className="absolute inset-x-1 bottom-1 inline-flex items-center justify-center gap-1 rounded-full border border-[#E8CC7D]/85 bg-[#090A0D]/90 px-1.5 py-0.5 text-[9px] font-semibold text-[#E8CC7D] transition-colors hover:bg-[#D4AF37] hover:text-[#090A0D]"
                          >
                            <ImagePlus className="h-2.5 w-2.5" aria-hidden="true" />
                            <span>تصویر</span>
                          </button>
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-editorial text-2xl font-medium text-[#F5F2EB]">
                          <EditableText
                            cmsKey={`${lang}:founder.${founder.id}.name`}
                            fallback={founderName}
                            label={`Founder Name: ${founderName}`}
                          />
                        </h3>
                        <p className="mt-1 text-xs font-medium text-[#E8CC7D]">
                          <EditableText
                            cmsKey={`${lang}:founder.${founder.id}.role`}
                            fallback={founderRole}
                            label={`Founder Role: ${founderName}`}
                          />
                        </p>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-[#F5F2EB]/75 sm:text-base">
                      <EditableText
                        cmsKey={`${lang}:founder.${founder.id}.bio`}
                        fallback={founderBio}
                        label={`Founder Bio: ${founderName}`}
                        multiline
                      />
                    </p>
                  </AmbientCard>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-20 border-t border-white/10 pt-16">
            <ScrollReveal>
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                  <EditableText
                    cmsKey={`${lang}:testimonials.kicker`}
                    fallback={
                      lang === "ar"
                        ? "آراء عملائنا"
                        : lang === "fa"
                          ? "نظرات مشتریان ما"
                          : "What Our Clients Say"
                    }
                    label="Testimonials Kicker"
                  />
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB] sm:text-4xl">
                  <EditableText
                    cmsKey={`${lang}:testimonials.heading`}
                    fallback={
                      lang === "ar"
                        ? "تجارب حقيقية من مشاريع مسقط"
                        : lang === "fa"
                          ? "تجربه‌های واقعی از پروژه‌های مسقط"
                          : "Trusted Across Residences in Muscat"
                    }
                    label="Testimonials Heading"
                  />
                </h2>
              </div>
            </ScrollReveal>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {TESTIMONIALS.map((item, idx) => (
                <ScrollReveal key={item.author.en} delay={idx * 60}>
                  <figure className="lux-card flex h-full flex-col justify-between border border-white/10 bg-[#090A0D] p-6">
                    <div>
                      <Quote className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                      <blockquote className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/80">
                        “
                        <EditableText
                          cmsKey={`${lang}:testimonial.${idx}.quote`}
                          fallback={item.quote[lang]}
                          label={`Testimonial ${idx + 1} Quote`}
                          multiline
                        />
                        ”
                      </blockquote>
                    </div>
                    <figcaption className="mt-6 border-t border-white/10 pt-4 text-xs">
                      <p className="font-semibold text-[#F5F2EB]">
                        <EditableText
                          cmsKey={`${lang}:testimonial.${idx}.author`}
                          fallback={item.author[lang]}
                          label={`Testimonial ${idx + 1} Author`}
                        />
                      </p>
                      <p className="mt-0.5 text-[#E8CC7D]/80">
                        <EditableText
                          cmsKey={`${lang}:testimonial.${idx}.role`}
                          fallback={item.role[lang]}
                          label={`Testimonial ${idx + 1} Role`}
                        />
                      </p>
                    </figcaption>
                  </figure>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="mt-20 border-t border-white/10 pt-16">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                  {lang === "ar"
                    ? "الأسئلة الشائعة"
                    : lang === "fa"
                      ? "پرسش‌های متداول"
                      : "Frequently Asked Questions"}
                </p>
                <h2 className="font-editorial mt-2 text-3xl font-medium text-[#F5F2EB]">
                  {lang === "ar"
                    ? "كل ما تحتاج معرفته قبل البدء"
                    : lang === "fa"
                      ? "پاسخ به پرسش‌های پرتکرار"
                      : "Clear Answers Before You Begin"}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Interactive Dark Muscat Project Map */}
      <MuscatProjectMap variant="dark" />

      {/* 11. Interactive 3D Material Studio Teaser (Warm Alabaster Contrast) */}
      <section className="relative border-t border-black/10 bg-[#F5F2EB] py-16 text-[#090A0D] sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <ScrollReveal>
            <div className="grid gap-8 border border-black/12 bg-white p-7 shadow-[0_18px_48px_rgba(9,10,13,0.06)] sm:p-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#9A7A2E] ltr:uppercase ltr:tracking-[0.2em]">
                  <Box className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{STUDIO_COPY[lang].homeTeaserKicker}</span>
                </p>
                <h2 className="font-editorial mt-3 text-3xl font-medium text-[#090A0D] sm:text-4xl">
                  <EditableText
                    cmsKey={`${lang}:studio.teaserTitle`}
                    fallback={STUDIO_COPY[lang].homeTeaserTitle}
                    label="3D Studio Teaser Title"
                  />
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#090A0D]/70 sm:text-base">
                  <EditableText
                    cmsKey={`${lang}:studio.teaserDesc`}
                    fallback={STUDIO_COPY[lang].homeTeaserDesc}
                    label="3D Studio Teaser Description"
                    multiline
                  />
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  {DOOR_FINISHES.slice(0, 6).map((swatch) => (
                    <span
                      key={swatch.id}
                      title={swatch.name[lang]}
                      className="inline-flex items-center gap-2 border border-black/12 bg-[#F5F2EB] px-2.5 py-1 text-[11px] font-medium text-[#090A0D]/80"
                    >
                      <span
                        className="h-3.5 w-3.5 shrink-0 border border-black/20"
                        style={{
                          background:
                            swatch.kind === "wood"
                              ? `linear-gradient(125deg, ${swatch.secondaryHex ?? swatch.hex}, ${swatch.hex})`
                              : swatch.hex,
                        }}
                        aria-hidden="true"
                      />
                      <span>{swatch.name[lang]}</span>
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5 lg:items-end">
                <Link
                  to="/studio"
                  className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#090A0D] px-7 text-sm font-semibold text-[#E8CC7D] transition-colors duration-300 hover:bg-[#1B1E26]"
                >
                  <Box className="h-4 w-4" aria-hidden="true" />
                  <span>{STUDIO_COPY[lang].homeTeaserCta}</span>
                  <DirArrow className="h-4 w-4" aria-hidden="true" />
                </Link>
                <p className="text-xs text-[#090A0D]/55 lg:text-end">
                  {STUDIO_COPY[lang].dragHint}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 12. Consultation CTA Banner + Company Profile PDF */}
      <section className="relative overflow-hidden border-t border-white/10 bg-[#121418] py-20 sm:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.18), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <ScrollReveal>
            <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.22em]">
              <EditableText
                cmsKey={`${lang}:ctaBanner.kicker`}
                fallback={t.ctaBanner.kicker}
                label="CTA Kicker"
              />
            </p>
            <h2
              className="font-editorial mx-auto mt-3 max-w-3xl text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
              style={{ textWrap: "balance" }}
            >
              <EditableText
                cmsKey={`${lang}:ctaBanner.heading`}
                fallback={t.ctaBanner.heading}
                label="CTA Heading"
              />
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F5F2EB]/75 sm:text-base">
              <EditableText
                cmsKey={`${lang}:ctaBanner.description`}
                fallback={t.ctaBanner.description}
                label="CTA Description"
                multiline
              />
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-gold inline-flex h-12 items-center gap-2.5 rounded-full bg-[#D4AF37] px-7 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <WhatsAppLogo className="h-4 w-4" />
                <EditableText
                  cmsKey={`${lang}:ctaBanner.whatsappCta`}
                  fallback={t.ctaBanner.whatsappCta}
                  label="CTA WhatsApp Button"
                />
              </a>
              <Link
                to="/contact"
                className="lux-btn-outline inline-flex h-12 items-center gap-2.5 rounded-full border border-white/25 px-7 text-sm font-medium text-[#F5F2EB] hover:border-[#E8CC7D] hover:text-[#E8CC7D]"
              >
                <EditableText
                  cmsKey={`${lang}:ctaBanner.contactCta`}
                  fallback={t.ctaBanner.contactCta}
                  label="CTA Contact Button"
                />
                <DirArrow className="h-4 w-4" aria-hidden="true" />
              </Link>
              <CompanyProfileButton variant="outline" className="rounded-full" />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
