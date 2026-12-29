import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useI18n } from "../lib/i18n";
import { Link, useRouter } from "../lib/router";
import { BrandCrest, IranFlag, OmanFlag, UKFlag } from "./BrandIcons";

export function Navbar() {
  const { t, lang, setLanguage } = useI18n();
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const navItems = [
    { to: "/", label: t.nav.home, active: pathname === "/" },
    { to: "/projects", label: t.nav.projects, active: pathname.startsWith("/projects") },
    { to: "/services", label: t.nav.services, active: pathname === "/services" },
    { to: "/studio", label: t.nav.studio, active: pathname === "/studio" },
    { to: "/about", label: t.nav.about, active: pathname === "/about" },
    { to: "/contact", label: t.nav.contact, active: pathname === "/contact" },
  ];

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-5">
        {/* Physical LTR outer bar so Oman + UK flags are always anchored at the top-right corner */}
        <div
          dir="ltr"
          className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-full border px-3.5 transition-all duration-500 sm:h-[62px] sm:px-5 ${
            scrolled
              ? "border-white/15 bg-[#090A0D]/85 shadow-[0_18px_52px_rgba(0,0,0,0.62)] backdrop-blur-xl"
              : "border-white/10 bg-[#090A0D]/70 shadow-[0_12px_36px_rgba(0,0,0,0.42)] backdrop-blur-xl"
          }`}
        >
          {/* Zone 1: Brand crest + single-line wordmark */}
          <Link
            to="/"
            dir={lang === "en" ? "ltr" : "rtl"}
            className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap ps-1 text-[#F5F2EB] transition-colors duration-300 hover:text-[#E8CC7D]"
          >
            <BrandCrest
              className="h-8 w-8 rounded-full transition-colors duration-300 group-hover:border-[#E8CC7D] sm:h-9 sm:w-9"
              alt={t.brand}
            />
            <span className="font-editorial text-sm font-semibold tracking-tight sm:text-lg lg:text-xl">
              {t.brand}
            </span>
          </Link>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            dir={lang === "en" ? "ltr" : "rtl"}
            aria-label={lang === "en" ? "Primary navigation" : "منوی اصلی"}
            className="hidden items-center gap-1 md:flex lg:gap-1.5"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`group relative whitespace-nowrap shrink-0 rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-300 lg:px-3.5 lg:text-sm ${
                  item.active
                    ? "bg-[#D4AF37]/12 text-[#E8CC7D]"
                    : "text-[#F5F2EB]/78 hover:text-[#E8CC7D]"
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  {item.active && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#E8CC7D]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                </span>
              </Link>
            ))}
          </nav>

          {/* Zone 3: Top-right Oman & UK flag language icons + mobile trigger */}
          <div className="flex shrink-0 items-center gap-2 pe-0.5">
            <div
              className="flex items-center gap-1 rounded-full border border-white/12 bg-[#121418]/90 p-1"
              role="group"
              aria-label="Language selector"
            >
              <button
                type="button"
                onClick={() => setLanguage("ar")}
                title="العربية (عُمان)"
                aria-label="Switch language to Arabic"
                aria-pressed={lang === "ar"}
                className={`flex h-7 w-9 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 ${
                  lang === "ar"
                    ? "border-[#E8CC7D] opacity-100 shadow-[0_0_12px_rgba(232,204,125,0.38)]"
                    : "border-transparent opacity-65 hover:border-white/30 hover:opacity-100"
                }`}
              >
                <OmanFlag className="h-[16px] w-[24px]" />
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                title="English"
                aria-label="Switch language to English"
                aria-pressed={lang === "en"}
                className={`flex h-7 w-9 items-center justify-center overflow-hidden rounded-full border transition-all duration-300 ${
                  lang === "en"
                    ? "border-[#E8CC7D] opacity-100 shadow-[0_0_12px_rgba(232,204,125,0.38)]"
                    : "border-transparent opacity-65 hover:border-white/30 hover:opacity-100"
                }`}
              >
                <UKFlag className="h-[16px] w-[24px]" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#F5F2EB] transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#E8CC7D] md:hidden"
              aria-label={t.nav.openMenu}
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-[#0B0D10]/80 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative ms-auto flex h-full w-full max-w-xs flex-col justify-between border-s border-white/10 bg-[#0B0D10] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <span className="flex items-center gap-2.5 font-editorial text-base font-semibold text-[#F8F6F2]">
                  <BrandCrest className="h-8 w-8" alt={t.brand} />
                  <span>{t.brand}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-[#F8F6F2] hover:border-[#C8A24A] hover:text-[#E4C77C]"
                  aria-label={t.nav.closeMenu}
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col divide-y divide-white/10">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`py-4 text-base font-medium transition-colors ${
                      item.active ? "text-[#E4C77C]" : "text-[#F8F6F2]/85 hover:text-[#E4C77C]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-5">
              <p className="text-xs text-[#F8F6F2]/55">{t.locationLabel}</p>
              <div className="grid grid-cols-3 gap-2" dir="ltr">
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("ar");
                    setMobileOpen(false);
                  }}
                  className={`flex h-10 items-center justify-center gap-1.5 border text-xs transition-colors ${
                    lang === "ar"
                      ? "border-[#E4C77C] bg-[#C8A24A]/15 text-[#E4C77C]"
                      : "border-white/15 text-[#F8F6F2]/75"
                  }`}
                >
                  <OmanFlag className="h-3.5 w-5" />
                  <span>AR</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("en");
                    setMobileOpen(false);
                  }}
                  className={`flex h-10 items-center justify-center gap-1.5 border text-xs transition-colors ${
                    lang === "en"
                      ? "border-[#E4C77C] bg-[#C8A24A]/15 text-[#E4C77C]"
                      : "border-white/15 text-[#F8F6F2]/75"
                  }`}
                >
                  <UKFlag className="h-3.5 w-5" />
                  <span>EN</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage("fa");
                    setMobileOpen(false);
                  }}
                  className={`flex h-10 items-center justify-center gap-1.5 border text-xs transition-colors ${
                    lang === "fa"
                      ? "border-[#E4C77C] bg-[#C8A24A]/15 text-[#E4C77C]"
                      : "border-white/15 text-[#F8F6F2]/75"
                  }`}
                >
                  <IranFlag className="h-3.5 w-5" />
                  <span>pers</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
