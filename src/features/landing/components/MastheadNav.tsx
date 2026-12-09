import { useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { ActionLink, Button } from "@/components/ui/button";
import { useScrollProgress } from "@/features/landing/hooks/useScrollProgress";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";
import { cn } from "@/lib/utils";

interface MastheadNavProps {
  brand: LandingContentDto["brand"];
  navigation: LandingContentDto["navigation"];
  contact: LandingContentDto["contact"];
}

export function MastheadNav({ brand, navigation, contact }: MastheadNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrollProgress(36);

  return (
    <header className={cn("masthead-bar", isScrolled && "masthead-bar--scrolled")}>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>

      <div className="page-shell">
        <div className="masthead-inner">
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-[var(--space-lg)]"
          >
            {navigation.map((item) => (
              <a key={item.id} href={item.href} className="masthead-link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex lg:hidden items-center">
            <Button
              variant="quiet"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className="min-h-[44px] min-w-[44px] px-[var(--space-sm)]"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </Button>
          </div>

          <a
            href="#topo"
            aria-label={`${brand.name}, início`}
            className="justify-self-center inline-flex items-center shrink-0 min-h-[44px]"
          >
            <img
              src={brand.logoSrc}
              alt={brand.name}
              width={brand.logoWidth}
              height={brand.logoHeight}
              className="h-12 sm:h-14 w-auto max-w-none shrink-0"
              fetchPriority="high"
            />
          </a>

          <div className="justify-self-end flex items-center gap-[var(--space-md)]">
            <a
              href={contact.phoneHref}
              className="masthead-phone hidden md:inline-flex items-center gap-[var(--space-xs)]"
            >
              <Phone size={15} aria-hidden="true" className="shrink-0 text-accent" />
              <span>{contact.phoneDisplay}</span>
            </a>

            <ActionLink
              href={contact.whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="quiet"
              className="hidden sm:inline-flex"
            >
              <span>Pedir orçamento</span>
              <ArrowUpRight size={15} aria-hidden="true" className="btn-icon-shift text-accent" />
            </ActionLink>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu móvel"
          className="lg:hidden bg-paper"
        >
          <div className="page-shell py-[var(--space-lg)] flex flex-col gap-[var(--space-sm)]">
            {navigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="masthead-link text-[length:var(--text-lg)] font-display"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href={contact.phoneHref}
              className="masthead-phone inline-flex items-center gap-[var(--space-xs)]"
            >
              <Phone size={16} aria-hidden="true" className="shrink-0 text-accent" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <ActionLink
              href={contact.whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="w-full mt-[var(--space-xs)]"
            >
              <span>{contact.ctaLabel}</span>
              <ArrowUpRight size={18} aria-hidden="true" className="btn-icon-shift" />
            </ActionLink>
          </div>
        </nav>
      )}
    </header>
  );
}
