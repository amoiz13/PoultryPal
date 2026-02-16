"use client";

import { useState, useEffect } from 'react';
import type { Flock } from '@/lib/types';
import { getFlockPerformanceSummary } from '@/lib/actions';
import { logs } from '@/lib/data';
import { differenceInDays, parseISO, format, subDays } from 'date-fns';
import { Skeleton } from '@/components/ui/skeleton';

export function PerformanceSummary({ flock }: { flock: Flock }) {
  const [summary, setSummary] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      if (!flock) return;
      setLoading(true);

      const daysSinceStart = differenceInDays(new Date(), parseISO(flock.startDate));
      const summaryPeriodEndDate = format(new Date(), 'yyyy-MM-dd');
      const summaryPeriodStartDate = format(subDays(new Date(), 7), 'yyyy-MM-dd');

      const periodLogs = logs.filter(l => l.flockId === flock.id && l.date >= summaryPeriodStartDate && l.date <= summaryPeriodEndDate);
      
      const mortalityCountInPeriod = periodLogs.filter(l => l.type === 'mortality').reduce((s, l) => s + l.quantity, 0);
      const totalFeedConsumptionInPeriod = periodLogs.filter(l => l.type === 'feed').reduce((s, l) => s + l.quantity, 0);
      const totalWaterConsumptionInPeriod = periodLogs.filter(l => l.type === 'water').reduce((s, l) => s + l.quantity, 0);
      const equipmentIssuesInPeriod = periodLogs.filter(l => l.type === 'equipment').map(l => l.notes || 'Unspecified issue');

      const input = {
        flockName: flock.name,
        startDate: flock.startDate,
        initialBirdCount: flock.initialBirdCount,
        currentBirdCount: flock.currentBirdCount,
        summaryPeriodStartDate: summaryPeriodStartDate,
        summaryPeriodEndDate: summaryPeriodEndDate,
        mortalityCountInPeriod: mortalityCountInPeriod,
        totalFeedConsumptionInPeriod: Math.round(totalFeedConsumptionInPeriod),
        totalWaterConsumptionInPeriod: Math.round(totalWaterConsumptionInPeriod),
        equipmentIssuesInPeriod: equipmentIssuesInPeriod,
        totalMortalityOverall: flock.initialBirdCount - flock.currentBirdCount,
        totalFeedOverall: flock.totalFeedUsed,
        totalWaterOverall: flock.totalWaterUsed,
        daysSinceFlockStart: daysSinceStart,
      };

      try {
        const result = await getFlockPerformanceSummary(input);
        setSummary(result.summary);
      } catch (error) {
        setSummary("Failed to generate performance summary.");
      } finally {
        setLoading(false);
      }
    }

    fetchSummary();
  }, [flock]);

  if (loading) {
    return (
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </div>
    );
  }

  return (
    <div className="prose prose-sm dark:prose-invert max-w-none">
      <p>{summary}</p>
    </div>
  );
}
