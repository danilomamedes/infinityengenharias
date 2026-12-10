import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { ActionLink, Button } from "@/components/ui/button";
import type { LandingContentDto } from "@/features/landing/services/landingContent.api";
import { buildWhatsAppUrl } from "@/features/landing/utils/whatsapp";

interface WhatsAppWidgetProps {
  widget: LandingContentDto["whatsappWidget"];
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="size-7"
    >
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.76-1.65-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.01-1.04 2.47s1.07 2.87 1.22 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.41-.07-.13-.27-.2-.57-.35ZM12.05 21.8h-.02a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.7.97.99-3.61-.23-.37a9.77 9.77 0 0 1-1.5-5.22c0-5.4 4.4-9.8 9.82-9.8a9.74 9.74 0 0 1 6.93 2.88 9.72 9.72 0 0 1 2.87 6.93c0 5.4-4.4 9.8-9.81 9.8ZM20.52 3.45A11.74 11.74 0 0 0 12.05 0C5.52 0 .2 5.31.2 11.84c0 2.09.55 4.13 1.59 5.93L.1 24l6.37-1.67a11.82 11.82 0 0 0 5.58 1.42h.01c6.53 0 11.85-5.31 11.85-11.84a11.77 11.77 0 0 0-3.46-8.38Z" />
    </svg>
  );
}

export function WhatsAppWidget({ widget }: WhatsAppWidgetProps) {
  const [open, setOpen] = useState(false);
  const widgetHref = buildWhatsAppUrl(
    widget.whatsappUrl,
    "Olá, Infinity Engenharias! Vim pelo site e gostaria de solicitar um orçamento gratuito."
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="wa-widget-wrap">
      {open && (
        <div
          id="whatsapp-chat-popover"
          role="dialog"
          aria-label={`Atendimento ${widget.chatTitle}`}
          className="wa-popover"
        >
          <div className="flex items-center justify-between gap-[var(--space-sm)]">
            <div className="flex items-center gap-[var(--space-sm)] min-w-0">
              <img
                src={widget.avatarSrc}
                alt={widget.chatTitle}
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
                className="h-11 w-11 rounded-[var(--radius-pill)] object-cover shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-[var(--space-xs)]">
                  <p className="font-display font-medium text-ink leading-tight">
                    {widget.chatTitle}
                  </p>
                  <span className="wa-online-dot" aria-hidden="true" />
                </div>
                <p className="text-[length:var(--text-xs)] text-muted truncate">
                  {widget.chatSubtitle}
                </p>
              </div>
            </div>

            <Button
              variant="quiet"
              aria-label="Fechar atendimento WhatsApp"
              className="min-h-[44px] min-w-[44px] px-[var(--space-xs)]"
              onClick={() => setOpen(false)}
            >
              <X size={18} aria-hidden="true" />
            </Button>
          </div>

          <div className="slider-well">
            <span className="text-[length:var(--text-xs)] font-medium text-accent">
              {widget.senderName}
            </span>
            <p className="text-ink text-[length:var(--text-md)]">
              {widget.welcomeMessage}
            </p>
          </div>

          <ActionLink
            href={widgetHref}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            className="w-full"
          >
            <span>{widget.buttonLabel}</span>
            <ArrowUpRight size={17} aria-hidden="true" className="btn-icon-shift" />
          </ActionLink>
        </div>
      )}

      <Button
        variant="secondary"
        className="wa-fab"
        aria-expanded={open}
        aria-controls="whatsapp-chat-popover"
        aria-label={
          open
            ? "Fechar atendimento pelo WhatsApp"
            : "Abrir atendimento pelo WhatsApp"
        }
        onClick={() => setOpen((prev) => !prev)}
      >
        {open ? <X size={22} aria-hidden="true" /> : <WhatsAppIcon />}
      </Button>
    </div>
  );
}
