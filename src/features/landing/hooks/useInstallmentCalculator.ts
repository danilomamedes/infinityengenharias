import { useMemo, useState } from "react";
import { formatBrlWhole } from "@/features/landing/utils/currency";
import { buildWhatsAppUrl } from "@/features/landing/utils/whatsapp";

export const INSTALLMENT_OPTIONS = [3, 6, 10, 12] as const;
export type InstallmentCount = (typeof INSTALLMENT_OPTIONS)[number];

const MIN_BUDGET = 1200;
const MAX_BUDGET = 60000;
const STEP_BUDGET = 600;
const DEFAULT_BUDGET = 18000;

export function useInstallmentCalculator(baseWhatsAppUrl: string) {
  const [budget, setBudget] = useState<number>(DEFAULT_BUDGET);
  const [installments, setInstallments] = useState<InstallmentCount>(12);

  const monthlyInstallment = useMemo(() => budget / installments, [budget, installments]);

  const formattedBudget = useMemo(() => formatBrlWhole(budget), [budget]);
  const formattedMonthly = useMemo(() => formatBrlWhole(monthlyInstallment), [monthlyInstallment]);

  const quoteHref = useMemo(() => {
    const message = `Olá, Infinity Engenharias. Simulei mão de obra de ${formattedBudget} em ${installments}x de ${formattedMonthly} sem juros e gostaria de solicitar um orçamento gratuito.`;
    return buildWhatsAppUrl(baseWhatsAppUrl, message);
  }, [baseWhatsAppUrl, formattedBudget, formattedMonthly, installments]);

  return {
    budget,
    setBudget,
    installments,
    setInstallments,
    minBudget: MIN_BUDGET,
    maxBudget: MAX_BUDGET,
    stepBudget: STEP_BUDGET,
    monthlyInstallment,
    formattedBudget,
    formattedMonthly,
    quoteHref,
  };
}
