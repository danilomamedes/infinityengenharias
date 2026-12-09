import { useEffect, useState } from "react";
import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { ActionLink } from "@/components/ui/button";
import { scrollToSection } from "@/features/landing/hooks/useLenisScroll";
import { useScrollProgress } from "@/features/landing/hooks/useScrollProgress";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";
import { buildWhatsAppUrl } from "@/features/landing/utils/whatsapp";
import { cn } from "@/lib/utils";

interface MastheadNavProps {
  brand: LandingContentDto["brand"];
  navigation: LandingContentDto["navigation"];
  contact: LandingContentDto["contact"];
}

export function MastheadNav({ brand, navigation, contact }: MastheadNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrollProgress(36);
  const navQuoteHref = buildWhatsAppUrl(
    contact.whatsappQuoteUrl,
    "Olá, Infinity Engenharias! Vim pelo site e gostaria de solicitar um orçamento gratuito."
  );

  useEffect(() => {
    if (!menuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const handleMobileNav = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    window.setTimeout(() => {
      scrollToSection(id);
    }, 180);
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={cn(
          "masthead-bar",
          (isScrolled || menuOpen) && "masthead-bar--scrolled"
        )}
      >
        <a className="skip-link" href="#main">
          Pular para o conteúdo
        </a>

        <div className="page-shell">
          <div className="masthead-inner">
            <nav
              aria-label="Navegação principal"
              className="hidden lg:flex items-center gap-[var(--space-sm)]"
            >
              {navigation.map((item) => (
                <a key={item.id} href={item.href} className="masthead-link">
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href="#topo"
              aria-label={`${brand.name}, início`}
              className="lg:justify-self-center inline-flex items-center shrink-0 min-h-[44px]"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src={brand.logoSrc}
                alt={brand.name}
                width={brand.logoWidth}
                height={brand.logoHeight}
                className="h-11 sm:h-14 w-auto max-w-none shrink-0"
                fetchPriority="high"
              />
            </a>

            <div className="lg:justify-self-end flex items-center gap-[var(--space-sm)]">
              <a
                href={contact.phoneHref}
                className="masthead-phone hidden xl:inline-flex items-center gap-[var(--space-xs)]"
              >
                <Phone size={15} aria-hidden="true" className="shrink-0 text-accent" />
                <span>{contact.phoneDisplay}</span>
              </a>

              <ActionLink
                href={navQuoteHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="quiet"
                className="hidden md:inline-flex"
              >
                <span>Pedir orçamento</span>
                <ArrowUpRight size={15} aria-hidden="true" className="btn-icon-shift text-accent" />
              </ActionLink>

              <button
                type="button"
                className="mobile-menu-toggle lg:hidden"
                aria-expanded={menuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                <span className="mobile-menu-bars" aria-hidden="true">
                  <motion.span
                    className="mobile-menu-bar"
                    animate={
                      menuOpen
                        ? { y: 4, rotate: 45 }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <motion.span
                    className="mobile-menu-bar"
                    animate={
                      menuOpen
                        ? { y: -4, rotate: -45 }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <div className="mobile-drawer-root lg:hidden">
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />

            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Menu móvel"
              className="mobile-drawer-panel"
              initial={{ opacity: 0, y: -18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="page-shell mobile-drawer-inner">
                <ul className="mobile-drawer-list">
                  {navigation.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{
                        duration: 0.28,
                        delay: 0.05 + idx * 0.045,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <a
                        href={item.href}
                        className="mobile-drawer-link"
                        onClick={(event) => handleMobileNav(event, item.id)}
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="text-accent shrink-0"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  className="mobile-drawer-footer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.3, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ActionLink
                    href={navQuoteHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    className="w-full"
                    onClick={() => setMenuOpen(false)}
                  >
                    <span>{contact.ctaLabel}</span>
                    <ArrowUpRight size={18} aria-hidden="true" className="btn-icon-shift" />
                  </ActionLink>

                  <div className="mobile-drawer-meta">
                    <a
                      href={contact.phoneHref}
                      className="masthead-phone inline-flex items-center gap-[var(--space-xs)]"
                    >
                      <Phone size={15} aria-hidden="true" className="shrink-0 text-accent" />
                      <span>{contact.phoneDisplay}</span>
                    </a>

                    <p className="inline-flex items-start gap-[var(--space-xs)] text-[length:var(--text-xs)] text-muted">
                      <MapPin
                        size={14}
                        aria-hidden="true"
                        className="shrink-0 text-accent mt-[var(--space-3xs)]"
                      />
                      <span>{contact.address}</span>
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
