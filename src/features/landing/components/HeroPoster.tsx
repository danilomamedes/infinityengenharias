import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import BlurText from "@/components/react-bits/BlurText";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import { ActionLink } from "@/components/ui/button";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";

interface HeroPosterProps {
  hero: LandingContentDto["hero"];
  whatsappQuoteUrl: string;
}

export function HeroPoster({ hero, whatsappQuoteUrl }: HeroPosterProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
      setIsPaused(false);
    } else {
      video.pause();
      setIsPaused(true);
    }
  };

  return (
    <section
      id="topo"
      className="hero-stage"
      aria-labelledby="hero-heading"
      data-enter=""
    >
      <div className="hero-photo-layer" aria-hidden="true">
        {reducedMotion ? (
          <img
            src={hero.imageSrc}
            alt={hero.imageAlt}
            width={hero.imageWidth}
            height={hero.imageHeight}
            className="hero-photo"
            fetchPriority="high"
          />
        ) : (
          <video
            ref={videoRef}
            className="hero-photo"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.imageSrc}
          >
            <source src={hero.videoWebmSrc} type="video/webm" />
            <source src={hero.videoMp4Src} type="video/mp4" />
          </video>
        )}
      </div>

      <div className="hero-scrim" aria-hidden="true" />

      <div className="page-shell hero-content">
        <div className="hero-copy-block hero-enter-item">
          <p className="hero-kicker">
            <ShinyText
              text={hero.kicker}
              color="var(--color-accent)"
              shineColor="var(--color-ink)"
              speed={4.5}
              trigger="view"
              pauseOnHover
            />
          </p>

          <BlurText
            as="h1"
            id="hero-heading"
            text={hero.headline}
            trigger="load"
            animateBy="words"
            direction="bottom"
            delay={55}
            stepDuration={0.34}
            blur={8}
            distance={20}
          />

          <p className="lead text-ink-2">{hero.lead}</p>

          <div className="hero-actions">
            <Magnet padding={36} magnetStrength={5} maxOffset={9}>
              <ActionLink
                href={whatsappQuoteUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight size={18} aria-hidden="true" className="btn-icon-shift" />
              </ActionLink>
            </Magnet>

            <ActionLink href={hero.secondaryCtaHref} variant="quiet">
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDown size={16} aria-hidden="true" className="text-accent" />
            </ActionLink>
          </div>
        </div>
      </div>

      {!reducedMotion && (
        <button
          type="button"
          className="hero-video-toggle"
          aria-pressed={isPaused}
          aria-label={isPaused ? "Reproduzir vídeo de fundo" : "Pausar vídeo de fundo"}
          onClick={togglePlayback}
        >
          {isPaused ? (
            <Play size={16} aria-hidden="true" />
          ) : (
            <Pause size={16} aria-hidden="true" />
          )}
        </button>
      )}
    </section>
  );
}
