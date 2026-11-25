"use client";

import { useState } from "react";
import { CHLink, CHSectionLabel, EmptyState, ErrorState } from "@/components/common";
import { useSpendingRange } from "./hooks/useSpendingRange";
import { useSpendingSummary } from "./hooks/useSpendingSummary";
import { useSpendingTrend } from "./hooks/useSpendingTrend";
import { useSpendingByCategory } from "./hooks/useSpendingByCategory";
import { useSpendingByStore } from "./hooks/useSpendingByStore";
import { SpendingHeader } from "./components/SpendingHeader";
import { DateRangeChips } from "./components/DateRangeChips";
import { SpendingSummary } from "./components/SpendingSummary";
import { SpendingLoadingState } from "./components/SpendingLoadingState";
import { TrendSection } from "./components/TrendSection";
import { SpendBarList } from "./components/SpendBarList";
import { formatRangeLabel } from "./utils";
import { StoreSection } from "./components/StoreSection";

/**
 * Maps directly to `cookhouse-api/src/modules/spending/`'s five read-only
 * queries: `summary` (the hero), `trend` (the chart + table), `topItems`
 * (the drill-down), `byCategory` (a bar-list) and `byStore` (a chart).
 * Changing the date-range preset re-runs all five against the same range.
 */
export function SpendingScreen() {
  const { preset, setPreset, range } = useSpendingRange();
  const { summary, isLoading, isError, error, refetch } = useSpendingSummary(range);
  const trend = useSpendingTrend(range);
  const byCategory = useSpendingByCategory(range);

  // Store's category chips are the categories with spend in this range. A
  // selection that falls out of range when the preset changes resets to All.
  const [storeCategory, setStoreCategory] = useState<string | null>(null);
  const storeCategoryOptions = byCategory.rows
    .map((row) => row.label)
    .filter((category) => category !== "Uncategorized");
  const activeStoreCategory =
    storeCategory && storeCategoryOptions.includes(storeCategory) ? storeCategory : null;
  const byStore = useSpendingByStore(range, activeStoreCategory);

  if (isLoading) {
    return <SpendingLoadingState />;
  }

  if (isError || !summary) {
    return (
      <ErrorState
        title="Couldn't load spending"
        message={error?.message}
        onRetry={() => void refetch()}
      />
    );
  }

  if (summary.purchaseCount === 0) {
    return (
      <div className="flex flex-col">
        <SpendingHeader subtitle={`${formatRangeLabel(range.from, range.to)} · 0 purchases`} />
        <DateRangeChips preset={preset} onChange={setPreset} />
        <EmptyState
          title="No spending yet"
          message="Shows up here once you scan a receipt or log a purchase."
          action={
            <CHLink variant="primary" href="/receipts/new">
              Scan a receipt
            </CHLink>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      <SpendingHeader
        subtitle={`${formatRangeLabel(range.from, range.to)} · ${summary.purchaseCount} purchases`}
      />

      <DateRangeChips preset={preset} onChange={setPreset} />

      <SpendingSummary
        total={summary.total}
        purchaseCount={summary.purchaseCount}
        from={range.from}
        to={range.to}
      />

      <div className="px-[22px]">
        <TrendSection
          months={trend.months}
          selectedMonth={trend.selectedMonth}
          onSelectMonth={trend.selectMonth}
          topItems={trend.topItems}
          isTopItemsLoading={trend.isTopItemsLoading}
        />
      </div>

      <CHSectionLabel className="mb-1 mt-1 px-[22px]">By category</CHSectionLabel>
      <SpendBarList
        rows={byCategory.rows}
        previewCount={5}
        moreLabel={(n) => `${n} more categor${n === 1 ? "y" : "ies"}`}
      />

      <StoreSection
        stores={byStore.stores}
        categories={storeCategoryOptions}
        selectedCategory={activeStoreCategory}
        onSelectCategory={setStoreCategory}
      />
    </div>
  );
}
