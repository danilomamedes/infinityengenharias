import { useRef } from "react";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { useSectionParallax } from "@/features/landing/hooks/useSectionParallax";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";

interface TrajectoryRowsProps {
  trajectorySection: LandingContentDto["trajectorySection"];
}

export function TrajectoryRows({ trajectorySection }: TrajectoryRowsProps) {
  const sectionRef = useRef<HTMLElement>(null);
  useSectionParallax(sectionRef);

  return (
    <section
      ref={sectionRef}
      id="trajetoria"
      className="trajectory-section"
      aria-labelledby="trajectory-heading"
    >
      <div className="page-shell">
        <div className="trajectory-layout">
          <div className="trajectory-sticky">
            <h2 id="trajectory-heading">{trajectorySection.heading}</h2>
            <p className="lead text-muted">{trajectorySection.lead}</p>
          </div>

          <div className="timeline-spine-wrap">
            <div className="timeline-spine-rail" aria-hidden="true">
              <div className="timeline-spine-fill" />
            </div>

            <ol className="list-none m-0 p-0">
              {trajectorySection.rows.map((row) => (
                <li key={row.id} className="timeline-step">
                  <span className="timeline-node" aria-hidden="true" />
                  <SpotlightCard
                    className="rb-spotlight-card rb-spotlight-card--elevated timeline-step-card"
                    spotlightColor="var(--color-accent)"
                    intensity={0.12}
                    borderGlow={0.48}
                    spotlightSize={260}
                    grain={0}
                  >
                    <h3 className="mb-[var(--space-xs)]">{row.title}</h3>
                    <p className="text-muted text-[length:var(--text-md)]">
                      {row.description}
                    </p>
                  </SpotlightCard>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
