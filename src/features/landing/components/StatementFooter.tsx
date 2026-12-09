import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BlurText from "@/components/react-bits/BlurText";
import Magnet from "@/components/react-bits/Magnet";
import { ActionLink } from "@/components/ui/button";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";
import { buildWhatsAppUrl } from "@/features/landing/utils/whatsapp";

interface StatementFooterProps {
  brand: LandingContentDto["brand"];
  contact: LandingContentDto["contact"];
}

export function StatementFooter({ brand, contact }: StatementFooterProps) {
  const currentYear = new Date().getFullYear();
  const footerQuoteHref = buildWhatsAppUrl(
    contact.whatsappQuoteUrl,
    "Olá, Infinity Engenharias! Gostaria de solicitar um orçamento gratuito para minha obra."
  );
  const directWhatsAppHref = buildWhatsAppUrl(
    contact.whatsappDirectUrl,
    "Olá, Infinity Engenharias! Vim pelo site e gostaria de falar com a equipe."
  );

  return (
    <footer id="contato" className="statement-footer">
      <div className="page-shell">
        <div className="flex flex-col items-start gap-[var(--space-lg)]">
          <BlurText
            as="h2"
            text={contact.closingStatement}
            className="footer-statement-head"
            trigger="view"
            animateBy="words"
            direction="bottom"
            delay={45}
            stepDuration={0.32}
            blur={6}
            distance={16}
          />

          <Magnet
            padding={36}
            magnetStrength={5}
            maxOffset={9}
            wrapperClassName="w-full sm:w-auto"
            innerClassName="w-full sm:w-auto"
          >
            <ActionLink
              href={footerQuoteHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="w-full sm:w-auto"
            >
              <span>{contact.ctaLabel}</span>
              <ArrowUpRight size={18} aria-hidden="true" className="btn-icon-shift" />
            </ActionLink>
          </Magnet>
        </div>

        <div className="footer-contact-grid">
          <div className="flex flex-col gap-[var(--space-xs)]">
            <span className="text-[length:var(--text-sm)] text-muted">Endereço</span>
            <address className="not-italic inline-flex items-start gap-[var(--space-xs)] text-ink text-[length:var(--text-md)] pt-[var(--space-xs)]">
              <MapPin
                size={16}
                aria-hidden="true"
                className="shrink-0 text-accent mt-[var(--space-2xs)]"
              />
              <span>{contact.address}</span>
            </address>
          </div>

          <div className="flex flex-col gap-[var(--space-3xs)]">
            <span className="text-[length:var(--text-sm)] text-muted">Contato direto</span>
            <a href={contact.phoneHref} className="footer-contact-link num">
              <Phone size={16} aria-hidden="true" className="shrink-0 text-accent" />
              <span>{contact.phoneDisplay}</span>
            </a>
            <a href={contact.emailHref} className="footer-contact-link footer-email-link">
              <Mail size={16} aria-hidden="true" className="shrink-0 text-accent" />
              <span>{contact.email}</span>
            </a>
          </div>

          <div className="flex flex-col gap-[var(--space-3xs)]">
            <span className="text-[length:var(--text-sm)] text-muted">Canais</span>
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <Instagram size={16} aria-hidden="true" className="shrink-0 text-accent" />
              <span>{contact.instagramHandle}</span>
            </a>
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-contact-link"
            >
              <MessageCircle size={16} aria-hidden="true" className="shrink-0 text-accent" />
              <span>Falar no WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="footer-colophon">
          <div className="inline-flex items-center gap-[var(--space-md)]">
            <img
              src={brand.logoSrc}
              alt={brand.name}
              width={brand.logoWidth}
              height={brand.logoHeight}
              loading="lazy"
              decoding="async"
              className="h-8 w-auto"
            />
            <span>{`${brand.legalName} © ${currentYear}. ${brand.tagline}.`}</span>
          </div>
          <span>Goiânia, Goiás</span>
        </div>
      </div>
    </footer>
  );
}
