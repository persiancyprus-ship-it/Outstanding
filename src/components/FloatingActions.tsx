import { buildWhatsAppUrl } from "../config";
import { useI18n } from "../lib/i18n";
import { InstagramAppBadge, WhatsAppAppBadge } from "./BrandIcons";

export function FloatingActions() {
  const { lang, isRTL } = useI18n();
  const waHref = buildWhatsAppUrl(
    lang === "ar"
      ? "مرحباً فن التصميم المتميّز، أود الاستفسار عن خدمات التصميم الداخلي."
      : lang === "fa"
        ? "سلام هنر طراحی متمایز، مایل به دریافت اطلاعات درباره خدمات طراحی داخلی هستم."
        : "Hello Outstanding Design Art, I would like to inquire about your interior design services."
  );

  return (
    <div
      className={`fixed bottom-5 z-30 flex flex-col gap-3 ${
        isRTL ? "left-4 sm:left-6" : "right-4 sm:right-6"
      }`}
    >
      <a
        href="https://www.instagram.com/Artdesigner_Oman/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "ar" ? "إنستغرام" : lang === "fa" ? "اینستاگرام" : "Instagram"}
        className="lux-fab block h-11 w-11 overflow-hidden rounded-[11px] shadow-[0_10px_28px_rgba(214,36,159,0.35)] hover:shadow-[0_14px_34px_rgba(214,36,159,0.5)]"
      >
        <InstagramAppBadge className="h-full w-full" />
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={lang === "ar" ? "واتساب" : lang === "fa" ? "واتساپ" : "WhatsApp"}
        className="lux-fab block h-11 w-11 overflow-hidden rounded-[11px] shadow-[0_10px_28px_rgba(37,211,102,0.35)] hover:shadow-[0_14px_34px_rgba(37,211,102,0.5)]"
      >
        <WhatsAppAppBadge className="h-full w-full" />
      </a>
    </div>
  );
}
