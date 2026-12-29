import { Check, Ruler, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { buildWhatsAppUrl } from "../config";
import { useI18n } from "../lib/i18n";
import type { Language } from "../types";
import { AmbientCard } from "./AmbientCard";
import { WhatsAppLogo } from "./BrandIcons";

interface ServiceRate {
  id: string;
  label: Record<Language, string>;
  /** Approximate OMR per linear meter (low–high range) */
  minPerM: number;
  maxPerM: number;
}

const SERVICE_RATES: ServiceRate[] = [
  {
    id: "kitchen",
    label: { en: "Kitchen Cabinets", ar: "خزائن المطبخ", fa: "کابینت آشپزخانه" },
    minPerM: 135,
    maxPerM: 195,
  },
  {
    id: "closet",
    label: { en: "Custom Closet", ar: "خزانة (كلوزِت)", fa: "کمد و کلوزت" },
    minPerM: 110,
    maxPerM: 160,
  },
  {
    id: "dressing",
    label: { en: "Dressing Room", ar: "غرفة ملابس", fa: "دریسینگ روم" },
    minPerM: 130,
    maxPerM: 190,
  },
  {
    id: "tv-wall",
    label: { en: "TV Media Wall", ar: "جدار التلفزيون", fa: "تی‌وی وال" },
    minPerM: 85,
    maxPerM: 140,
  },
  {
    id: "entrance",
    label: { en: "Entrance Wall", ar: "جدار المدخل", fa: "دیوار ورودی" },
    minPerM: 75,
    maxPerM: 125,
  },
  {
    id: "coffee-bar",
    label: { en: "Coffee Bar & Pantry", ar: "ركن القهوة", fa: "کافی‌بار و پنتری" },
    minPerM: 115,
    maxPerM: 165,
  },
  {
    id: "kids-room",
    label: { en: "Kids Bedroom", ar: "غرفة أطفال", fa: "اتاق کودک/نوجوان" },
    minPerM: 95,
    maxPerM: 145,
  },
  {
    id: "majlis",
    label: { en: "Majlis Wall Paneling", ar: "ديكور المجلس", fa: "دکوراسیون مجلس" },
    minPerM: 90,
    maxPerM: 150,
  },
];

interface TierOption {
  id: string;
  label: Record<Language, string>;
  note: Record<Language, string>;
  multiplier: number;
}

const FINISH_GRADES: TierOption[] = [
  {
    id: "mr-matte",
    label: { en: "Matte MR-MDF", ar: "MDF مطفي مقاوم للرطوبة", fa: "MDF مات ضد رطوبت" },
    note: { en: "PUR waterproof edge-band", ar: "حواف PUR ضد الرطوبة", fa: "لبه‌چسبانی ضدآب PUR" },
    multiplier: 1.0,
  },
  {
    id: "uv-gloss",
    label: { en: "Anti-Scratch UV / Acrylic", ar: "أكريليك و UV فاخر", fa: "اکریلیک / UV ضدخش" },
    note: { en: "Silky matte or high-gloss", ar: "ملمس مخملي أو لامع", fa: "مات مخملی یا های‌گلاس" },
    multiplier: 1.18,
  },
  {
    id: "veneer",
    label: { en: "Natural Wood Veneer", ar: "قشرة خشب طبيعي", fa: "روکش چوب طبیعی" },
    note: { en: "Walnut / Oak + satin lacquer", ar: "جوز أو بلوط بطلاء ساتان", fa: "گردو / بلوط با رنگ ساتن" },
    multiplier: 1.38,
  },
];

const HARDWARE_PACKAGES: TierOption[] = [
  {
    id: "standard",
    label: { en: "Standard Soft-Close", ar: "مفصلات إغلاق ناعم قياسية", fa: "آرام‌بند استاندارد" },
    note: { en: "Clean concealed hinges", ar: "مفصلات مخفية متينة", fa: "لولاهای مخفی باکیفیت" },
    multiplier: 1.0,
  },
  {
    id: "german-led",
    label: { en: "German Soft-Close + LED", ar: "ألماني + إضاءة LED بحساس", fa: "آلمانی + نور LED سنسوردار" },
    note: { en: "5-year hardware warranty", ar: "ضمان 5 سنوات على الإكسسوارات", fa: "۵ سال ضمانت یراق‌آلات" },
    multiplier: 1.14,
  },
  {
    id: "signature",
    label: { en: "Signature Glass & Velvet", ar: "الباقة الملكية + زجاج ومخمل", fa: "پکیج لوکس شیشه و مخمل" },
    note: { en: "German + aluminum frames + organizers", ar: "ألماني + إطارات ألمنيوم + منظمات", fa: "یراق آلمانی + فریم آلومینیوم + اکسسوری" },
    multiplier: 1.3,
  },
];

const COPY: Record<
  Language,
  {
    kicker: string;
    heading: string;
    headingItalic: string;
    description: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    metersUnit: string;
    estimateLabel: string;
    estimateNote: string;
    currency: string;
    whatsappCta: string;
    selectedSummary: string;
  }
> = {
  en: {
    kicker: "Interactive Estimator",
    heading: "Estimate Your Project in",
    headingItalic: "OMR",
    description:
      "Configure your service, approximate span, MDF finish grade, and hardware package to see an instant indicative budget range before your free site visit.",
    step1: "01. Select Service",
    step2: "02. Approximate Length",
    step3: "03. MDF Finish Grade",
    step4: "04. LED & Hardware",
    metersUnit: "linear meters",
    estimateLabel: "Estimated Budget Range",
    estimateNote:
      "Indicative estimate only. Final transparent quotation is issued after our free on-site laser measurement in Muscat.",
    currency: "OMR",
    whatsappCta: "Send Estimate to WhatsApp",
    selectedSummary: "Configuration Summary",
  },
  ar: {
    kicker: "حاسبة التكلفة التقديرية",
    heading: "قدّر ميزانية مشروعك بـ",
    headingItalic: "الريال العُماني",
    description:
      "اختر نوع الخدمة والطول التقريبي ودرجة التشطيب وباقة الإضاءة والإكسسوارات للحصول على نطاق سعري مبدئي فوري قبل زيارة المعاينة المجانية.",
    step1: "01. اختر الخدمة",
    step2: "02. الطول التقريبي",
    step3: "03. درجة تشطيب MDF",
    step4: "04. الإضاءة والإكسسوارات",
    metersUnit: "متر طولي",
    estimateLabel: "النطاق التقديري للميزانية",
    estimateNote:
      "هذا تقدير مبدئي استرشادي فقط. يتم إصدار عرض السعر النهائي بدقة بعد رفع المقاسات المجاني بالليزر في مسقط.",
    currency: "ر.ع",
    whatsappCta: "أرسل التقدير عبر واتساب",
    selectedSummary: "ملخص الاختيارات",
  },
  fa: {
    kicker: "برآورد آنلاین بودجه",
    heading: "تخمین تقریبی پروژه به",
    headingItalic: "ریال عمان",
    description:
      "نوع خدمت، متراژ تقریبی، درجه متریال MDF و پکیج یراق‌آلات را انتخاب کنید تا محدوده قیمتی حدودی پیش از بازدید رایگان نمایش داده شود.",
    step1: "01. انتخاب خدمت",
    step2: "02. طول تقریبی",
    step3: "03. نوع روکش و MDF",
    step4: "04. نورپردازی و یراق‌آلات",
    metersUnit: "متر طول",
    estimateLabel: "بازه تقریبی بودجه",
    estimateNote:
      "این مبلغ صرفاً برآورد اولیه است. پیش‌فاکتور دقیق و شفاف پس از بازدید و اندازه‌گیری رایگان لیزری در مسقط ارائه می‌شود.",
    currency: "OMR",
    whatsappCta: "ارسال برآورد به واتساپ",
    selectedSummary: "خلاصه انتخاب‌های شما",
  },
};

function roundTo10(n: number): number {
  return Math.round(n / 10) * 10;
}

export function QuoteEstimator() {
  const { lang } = useI18n();
  const c = COPY[lang];

  const [serviceId, setServiceId] = useState<string>(SERVICE_RATES[0].id);
  const [meters, setMeters] = useState<number>(5);
  const [finishId, setFinishId] = useState<string>(FINISH_GRADES[1].id);
  const [hardwareId, setHardwareId] = useState<string>(HARDWARE_PACKAGES[1].id);

  const selectedService =
    SERVICE_RATES.find((s) => s.id === serviceId) ?? SERVICE_RATES[0];
  const selectedFinish =
    FINISH_GRADES.find((f) => f.id === finishId) ?? FINISH_GRADES[0];
  const selectedHardware =
    HARDWARE_PACKAGES.find((h) => h.id === hardwareId) ?? HARDWARE_PACKAGES[0];

  const { lowOmr, highOmr } = useMemo(() => {
    const mult = selectedFinish.multiplier * selectedHardware.multiplier;
    return {
      lowOmr: roundTo10(selectedService.minPerM * meters * mult),
      highOmr: roundTo10(selectedService.maxPerM * meters * mult),
    };
  }, [selectedService, meters, selectedFinish, selectedHardware]);

  const waMessage = useMemo(() => {
    if (lang === "ar") {
      return `مرحباً فن التصميم المتميّز، أرغب في تأكيد عرض سعر لمشروعي:\n\nالخدمة: ${selectedService.label.ar}\nالطول التقريبي: ${meters} متر\nالتشطيب: ${selectedFinish.label.ar}\nالإكسسوارات والإضاءة: ${selectedHardware.label.ar}\nالنطاق التقديري: ${lowOmr} – ${highOmr} ر.ع`;
    }
    if (lang === "fa") {
      return `سلام هنر طراحی متمایز، مایل به دریافت پیش‌فاکتور دقیق بر اساس انتخاب زیر هستم:\n\nخدمت: ${selectedService.label.fa}\nطول تقریبی: ${meters} متر\nنوع MDF و روکش: ${selectedFinish.label.fa}\nیراق‌آلات و نور: ${selectedHardware.label.fa}\nبازه تقریبی: ${lowOmr} – ${highOmr} OMR`;
    }
    return `Hello Outstanding Design Art, I would like a detailed quote based on my estimate:\n\nService: ${selectedService.label.en}\nApprox. Length: ${meters}m\nFinish Grade: ${selectedFinish.label.en}\nLED & Hardware: ${selectedHardware.label.en}\nEstimated Range: ${lowOmr} – ${highOmr} OMR`;
  }, [lang, selectedService, meters, selectedFinish, selectedHardware, lowOmr, highOmr]);

  return (
    <section
      id="estimator"
      className="relative border-t border-white/10 bg-[#090A0D] py-20 text-[#F5F2EB] sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-arch-grid-dark opacity-50" />
      <div
        className="pointer-events-none absolute top-0 end-1/4 h-[360px] w-[360px] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.22em]">
            {c.kicker}
          </p>
          <h2
            className="font-editorial mt-2.5 text-3xl font-medium text-[#F5F2EB] sm:text-5xl"
            style={{ textWrap: "balance" }}
          >
            {c.heading}{" "}
            <span className={lang === "en" ? "italic font-normal text-[#E8CC7D]" : "text-[#E8CC7D]"}>
              {c.headingItalic}
            </span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#F5F2EB]/70 sm:text-base">
            {c.description}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Configurator Steps */}
          <div className="space-y-8 border border-white/10 bg-[#121418] p-6 sm:p-8 lg:col-span-8">
            {/* Step 1: Service */}
            <div>
              <p className="text-xs font-semibold text-[#E8CC7D]">{c.step1}</p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SERVICE_RATES.map((svc) => {
                  const active = svc.id === serviceId;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setServiceId(svc.id)}
                      aria-pressed={active}
                      className={`border px-3 py-3 text-start text-xs font-medium transition-all duration-200 ${
                        active
                          ? "border-[#E8CC7D] bg-[#D4AF37]/15 text-[#E8CC7D]"
                          : "border-white/10 bg-[#090A0D]/70 text-[#F5F2EB]/75 hover:border-white/25 hover:text-[#F5F2EB]"
                      }`}
                    >
                      {svc.label[lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Length Slider */}
            <div className="border-t border-white/10 pt-7">
              <div className="flex items-center justify-between gap-4">
                <p className="flex items-center gap-2 text-xs font-semibold text-[#E8CC7D]">
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{c.step2}</span>
                </p>
                <p className="tabular-nums text-lg font-semibold text-[#F5F2EB]">
                  {meters}{" "}
                  <span className="text-xs font-normal text-[#F5F2EB]/60">{c.metersUnit}</span>
                </p>
              </div>
              <input
                type="range"
                min={2}
                max={12}
                step={0.5}
                value={meters}
                onChange={(e) => setMeters(Number(e.target.value))}
                aria-label={c.step2}
                className="mt-4 h-1.5 w-full cursor-pointer appearance-none bg-white/15 accent-[#D4AF37]"
              />
              <div className="mt-2 flex justify-between text-[11px] tabular-nums text-[#F5F2EB]/45" dir="ltr">
                <span>2m</span>
                <span>4m</span>
                <span>6m</span>
                <span>8m</span>
                <span>10m</span>
                <span>12m</span>
              </div>
            </div>

            {/* Step 3: Finish Grade */}
            <div className="border-t border-white/10 pt-7">
              <p className="text-xs font-semibold text-[#E8CC7D]">{c.step3}</p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                {FINISH_GRADES.map((tier) => {
                  const active = tier.id === finishId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setFinishId(tier.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start border p-4 text-start transition-all duration-200 ${
                        active
                          ? "border-[#E8CC7D] bg-[#D4AF37]/14"
                          : "border-white/10 bg-[#090A0D]/60 hover:border-white/25"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            active ? "text-[#E8CC7D]" : "text-[#F5F2EB]"
                          }`}
                        >
                          {tier.label[lang]}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#E8CC7D]" />}
                      </div>
                      <span className="mt-1.5 text-[11px] leading-snug text-[#F5F2EB]/60">
                        {tier.note[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: LED & Hardware */}
            <div className="border-t border-white/10 pt-7">
              <p className="flex items-center gap-2 text-xs font-semibold text-[#E8CC7D]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{c.step4}</span>
              </p>
              <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
                {HARDWARE_PACKAGES.map((pkg) => {
                  const active = pkg.id === hardwareId;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setHardwareId(pkg.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start border p-4 text-start transition-all duration-200 ${
                        active
                          ? "border-[#E8CC7D] bg-[#D4AF37]/14"
                          : "border-white/10 bg-[#090A0D]/60 hover:border-white/25"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span
                          className={`text-xs font-semibold ${
                            active ? "text-[#E8CC7D]" : "text-[#F5F2EB]"
                          }`}
                        >
                          {pkg.label[lang]}
                        </span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#E8CC7D]" />}
                      </div>
                      <span className="mt-1.5 text-[11px] leading-snug text-[#F5F2EB]/60">
                        {pkg.note[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Output Panel */}
          <div className="lg:col-span-4">
            <AmbientCard className="border border-[#D4AF37]/45 bg-[#121418] p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.75)]">
              <p className="text-[11px] font-semibold text-[#E8CC7D] ltr:uppercase ltr:tracking-[0.2em]">
                {c.estimateLabel}
              </p>

              <div className="mt-4 border-b border-white/10 pb-6">
                <p
                  dir="ltr"
                  className="font-editorial text-4xl font-semibold tabular-nums text-[#F5F2EB] sm:text-5xl"
                >
                  {lowOmr.toLocaleString()} – {highOmr.toLocaleString()}
                </p>
                <p className="mt-1 text-sm font-medium text-[#E8CC7D]">{c.currency}</p>
              </div>

              <div className="mt-5 space-y-2.5 text-xs">
                <p className="font-semibold text-[#F5F2EB]/55">{c.selectedSummary}</p>
                <div className="flex justify-between gap-2 border-b border-white/5 pb-2">
                  <span className="text-[#F5F2EB]/60">{selectedService.label[lang]}</span>
                  <span className="tabular-nums font-medium text-[#F5F2EB]">{meters} m</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-white/5 pb-2">
                  <span className="text-[#F5F2EB]/60">{selectedFinish.label[lang]}</span>
                </div>
                <div className="flex justify-between gap-2 pb-1">
                  <span className="text-[#F5F2EB]/60">{selectedHardware.label[lang]}</span>
                </div>
              </div>

              <p className="mt-4 text-[11px] leading-relaxed text-[#F5F2EB]/55">
                {c.estimateNote}
              </p>

              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-btn-gold mt-6 flex h-12 w-full items-center justify-center gap-2.5 bg-[#D4AF37] px-6 text-sm font-semibold text-[#090A0D] hover:bg-[#E8CC7D]"
              >
                <WhatsAppLogo className="h-4 w-4 shrink-0" />
                <span>{c.whatsappCta}</span>
              </a>
            </AmbientCard>
          </div>
        </div>
      </div>
    </section>
  );
}
