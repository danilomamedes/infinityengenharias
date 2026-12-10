import { useEffect, useMemo, useRef } from "react";
import { ArrowUpRight, ShieldCheck, Wallet, Zap } from "lucide-react";
import Counter from "@/components/react-bits/Counter";
import Magnet from "@/components/react-bits/Magnet";
import RubberSegment from "@/components/react-bits/RubberSegment";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { ActionLink } from "@/components/ui/button";
import {
  INSTALLMENT_OPTIONS,
  useInstallmentCalculator,
  type InstallmentCount,
} from "@/features/landing/hooks/useInstallmentCalculator";
import type {
  LandingContentDto,
  PaymentBenefitDto,
} from "@/features/landing/services/landingContent.api";

interface InstallmentPlannerProps {
  paymentSection: LandingContentDto["paymentSection"];
  whatsappQuoteUrl: string;
}

const BRL_FORMAT: Intl.NumberFormatOptions = {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
};

function BenefitIcon({ iconKey }: { iconKey: PaymentBenefitDto["iconKey"] }) {
  if (iconKey === "zap") {
    return <Zap size={20} aria-hidden="true" />;
  }
  if (iconKey === "wallet") {
    return <Wallet size={20} aria-hidden="true" />;
  }
  return <ShieldCheck size={20} aria-hidden="true" />;
}

export function InstallmentPlanner({
  paymentSection,
  whatsappQuoteUrl,
}: InstallmentPlannerProps) {
  const {
    budget,
    setBudget,
    installments,
    setInstallments,
    minBudget,
    maxBudget,
    stepBudget,
    monthlyInstallment,
    formattedBudget,
    formattedMonthly,
    quoteHref,
  } = useInstallmentCalculator(whatsappQuoteUrl);

  const wellRef = useRef<HTMLDivElement>(null);

  const segmentItems = useMemo(
    () =>
      INSTALLMENT_OPTIONS.map((option) => ({
        value: String(option),
        label: `${option}x`,
      })),
    []
  );

  useEffect(() => {
    if (!wellRef.current) return;
    const pct = ((budget - minBudget) / (maxBudget - minBudget)) * 100;
    wellRef.current.style.setProperty("--level", `${pct.toFixed(2)}%`);
  }, [budget, minBudget, maxBudget]);

  return (
    <section
      id="parcelamento"
      className="planner-section"
      aria-labelledby="payment-heading"
    >
      <div className="page-shell">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[var(--space-lg)] items-end">
          <div className="lg:col-span-7">
            <h2 id="payment-heading">{paymentSection.heading}</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="lead text-muted">{paymentSection.lead}</p>
          </div>
        </div>

        <div className="planner-layout">
          <ul className="planner-benefits">
            {paymentSection.benefits.map((benefit) => (
              <li key={benefit.id} className="planner-benefit-row">
                <span className="planner-icon-box">
                  <BenefitIcon iconKey={benefit.iconKey} />
                </span>
                <div className="flex flex-col gap-[var(--space-2xs)]">
                  <h3>{benefit.title}</h3>
                  <p className="text-muted text-[length:var(--text-sm)]">
                    {benefit.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <SpotlightCard
            className="rb-spotlight-card planner-console"
            spotlightColor="var(--color-accent)"
            intensity={0.12}
            borderGlow={0.5}
            spotlightSize={320}
            grain={0}
            aria-label="Simulador ilustrativo de parcelamento sem juros"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-[var(--space-sm)]">
              <label
                htmlFor="budget-slider"
                className="text-ink-2 font-medium text-[length:var(--text-sm)]"
              >
                Mão de obra estimada
              </label>
              <output htmlFor="budget-slider" className="rb-counter-budget">
                <Counter
                  value={budget}
                  locale="pt-BR"
                  format={BRL_FORMAT}
                  fontSize="inherit"
                  className="rb-counter-num"
                  duration={0.5}
                  bounce={0.08}
                  textColor="var(--color-ink)"
                />
              </output>
            </div>

            <div ref={wellRef} className="slider-well">
              <input
                id="budget-slider"
                type="range"
                className="ribbon-range"
                min={minBudget}
                max={maxBudget}
                step={stepBudget}
                value={budget}
                onChange={(event) => setBudget(Number(event.target.value))}
                aria-valuetext={`${formattedBudget} em ${installments} vezes de ${formattedMonthly} sem juros`}
              />

              <div className="flex items-center justify-between text-[length:var(--text-xs)] text-muted num">
                <span>R$ 1.200</span>
                <span>R$ 60.000</span>
              </div>
            </div>

            <RubberSegment
              items={segmentItems}
              value={String(installments)}
              onChange={(val) => setInstallments(Number(val) as InstallmentCount)}
              trackColor="var(--color-paper-2)"
              thumbColor="var(--color-accent)"
              textColor="var(--color-ink-2)"
              activeTextColor="var(--color-accent-ink)"
              size="lg"
              radius={10}
              inset={4}
              equalSlots
              className="w-full"
              aria-label="Número de parcelas sem juros"
            />

            <div className="flex flex-wrap items-end justify-between gap-[var(--space-lg)] pt-[var(--space-sm)]">
              <div className="flex flex-col gap-[var(--space-2xs)]">
                <span className="text-[length:var(--text-sm)] text-muted">
                  Parcela estimada sem juros
                </span>
                <p className="rb-counter-monthly inline-flex flex-wrap items-baseline gap-x-[var(--space-xs)]">
                  <span className="num whitespace-nowrap">{`${installments}x de`}</span>
                  <Counter
                    value={Math.round(monthlyInstallment)}
                    locale="pt-BR"
                    format={BRL_FORMAT}
                    fontSize="inherit"
                    className="rb-counter-num"
                    duration={0.55}
                    bounce={0.12}
                    textColor="var(--color-accent)"
                  />
                </p>
              </div>

              <Magnet
                padding={28}
                magnetStrength={5}
                maxOffset={8}
                wrapperClassName="w-full sm:w-auto"
                innerClassName="w-full sm:w-auto"
              >
                <ActionLink
                  href={quoteHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  className="w-full sm:w-auto"
                >
                  <span>{paymentSection.ctaLabel}</span>
                  <ArrowUpRight size={18} aria-hidden="true" className="btn-icon-shift" />
                </ActionLink>
              </Magnet>
            </div>

            <div className="payments-strip">
              <p className="text-muted text-[length:var(--text-sm)]">
                {paymentSection.cardsNote}
              </p>
              <ul
                className="payments-grid list-none m-0 p-0"
                aria-label="Meios de pagamento aceitos"
              >
                {paymentSection.methods.map((method) => (
                  <li key={method.id} className="payment-badge-cell">
                    <img
                      src={method.src}
                      alt={method.name}
                      width={60}
                      height={40}
                      loading="lazy"
                      decoding="async"
                      className="payment-badge"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
