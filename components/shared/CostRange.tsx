"use client";

import { useLocale } from "next-intl";
import { NUMBER_LOCALE, uiLang } from "@/lib/ui-text";

interface CostRangeProps {
  min: number;
  max: number;
  currency?: string;
}

export default function CostRange({
  min,
  max,
  currency = "EUR",
}: CostRangeProps) {
  const format = new Intl.NumberFormat(NUMBER_LOCALE[uiLang(useLocale())]);
  const formattedMin = format.format(min);
  const formattedMax = format.format(max);

  if (min === max) {
    return (
      <span className="text-sm font-medium text-secondary">
        {formattedMin} {currency}
      </span>
    );
  }

  return (
    <span className="text-sm font-medium text-secondary">
      {formattedMin}–{formattedMax} {currency}
    </span>
  );
}
