import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play } from "lucide-react";
import BlurText from "@/components/react-bits/BlurText";
import Magnet from "@/components/react-bits/Magnet";
import ShinyText from "@/components/react-bits/ShinyText";
import { ActionLink } from "@/components/ui/button";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";
import { buildWhatsAppUrl } from "@/features/landing/utils/whatsapp";
import { cn } from "@/lib/utils";

interface HeroPosterProps {
  hero: LandingContentDto["hero"];
  whatsappQuoteUrl: string;
}

export function HeroPoster({ hero, whatsappQuoteUrl }: HeroPosterProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const showVideo = !reducedMotion && !videoFailed;
  const heroQuoteHref = buildWhatsAppUrl(
    whatsappQuoteUrl,
    "Olá, Infinity Engenharias! Gostaria de solicitar um orçamento gratuito para reforma ou construção em até 12x sem juros."
  );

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
        <img
          src={hero.imageSrc}
          alt={hero.imageAlt}
          width={hero.imageWidth}
          height={hero.imageHeight}
          className="hero-photo hero-photo--fallback"
          fetchPriority="high"
        />

        {showVideo && (
          <video
            ref={videoRef}
            className={cn(
              "hero-photo hero-video-layer",
              videoReady && "hero-video-layer--ready"
            )}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.imageSrc}
            onCanPlay={() => setVideoReady(true)}
            onPlaying={() => setVideoReady(true)}
            onError={() => setVideoFailed(true)}
          >
            <source src={hero.videoWebmSrc} type="video/webm" />
            <source
              src={hero.videoMp4Src}
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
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
            <Magnet
              padding={36}
              magnetStrength={5}
              maxOffset={9}
              wrapperClassName="w-full sm:w-auto"
              innerClassName="w-full sm:w-auto"
            >
              <ActionLink
                href={heroQuoteHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full sm:w-auto"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowUpRight size={18} aria-hidden="true" className="btn-icon-shift" />
              </ActionLink>
            </Magnet>

            <ActionLink
              href={hero.secondaryCtaHref}
              variant="quiet"
              className="w-full sm:w-auto"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDown size={16} aria-hidden="true" className="text-accent" />
            </ActionLink>
          </div>
        </div>
      </div>

      {showVideo && videoReady && (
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
