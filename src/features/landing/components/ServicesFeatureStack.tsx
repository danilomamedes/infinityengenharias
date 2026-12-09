import { useMemo } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { ActionLink } from "@/components/ui/button";
import { useActiveService } from "@/features/landing/hooks/useActiveService";
import { scrollToSection } from "@/features/landing/hooks/useLenisScroll";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";
import { buildWhatsAppUrl } from "@/features/landing/utils/whatsapp";

interface ServicesFeatureStackProps {
  servicesSection: LandingContentDto["servicesSection"];
  whatsappQuoteUrl: string;
}

export function ServicesFeatureStack({
  servicesSection,
  whatsappQuoteUrl,
}: ServicesFeatureStackProps) {
  const serviceIds = useMemo(
    () => servicesSection.items.map((item) => item.id),
    [servicesSection.items]
  );
  const activeId = useActiveService(serviceIds);

  return (
    <section
      id="servicos"
      className="services-section"
      aria-labelledby="services-heading"
    >
      <div className="page-shell">
        <div className="services-grid">
          <div className="services-sticky-rail">
            <h2 id="services-heading">{servicesSection.heading}</h2>
            <p className="lead text-muted">{servicesSection.lead}</p>

            <ul className="service-index-list" aria-label="Índice de serviços">
              {servicesSection.items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      className="service-index-btn"
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => scrollToSection(item.id)}
                    >
                      <span>{item.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="service-chapters-list">
            {servicesSection.items.map((item) => {
              const serviceQuoteHref = buildWhatsAppUrl(
                whatsappQuoteUrl,
                `Olá, Infinity Engenharias. Gostaria de solicitar um orçamento gratuito para ${item.whatsappTopic}.`
              );

              return (
                <article key={item.id} id={item.id} className="service-chapter">
                  <div className="service-photo-frame">
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="service-photo-img"
                    />
                  </div>

                  <div className="service-chapter-head">
                    <h3>{item.title}</h3>

                    <ActionLink
                      href={serviceQuoteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="quiet"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight size={15} aria-hidden="true" className="btn-icon-shift text-accent" />
                    </ActionLink>
                  </div>

                  <ul className="service-points-grid">
                    {item.points.map((point) => (
                      <li key={point} className="service-point-item">
                        <Check
                          size={16}
                          aria-hidden="true"
                          className="shrink-0 text-accent mt-[var(--space-3xs)]"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
