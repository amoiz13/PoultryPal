"use client"

import { logs } from "@/lib/data";
import { format, subDays } from "date-fns";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

export function OverviewChart({ flockId }: { flockId: string }) {
  const chartData = Array.from({ length: 14 }).map((_, i) => {
    const date = subDays(new Date(), 13 - i);
    const dateString = format(date, 'yyyy-MM-dd');
    
    const dailyMortality = logs
      .filter(l => l.flockId === flockId && l.type === 'mortality' && l.date === dateString)
      .reduce((sum, l) => sum + l.quantity, 0);

    const dailyFeed = logs
      .filter(l => l.flockId === flockId && l.type === 'feed' && l.date === dateString)
      .reduce((sum, l) => sum + l.quantity, 0);

    return {
      date: format(date, 'MMM d'),
      mortality: dailyMortality,
      feed: Math.round(dailyFeed),
    };
  });

  const chartConfig = {
    mortality: {
      label: "Mortality",
      color: "hsl(var(--destructive))",
    },
    feed: {
      label: "Feed (kg)",
      color: "hsl(var(--primary))",
    },
  } satisfies ChartConfig

  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <ResponsiveContainer>
        <BarChart data={chartData} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />
          <YAxis yAxisId="left" orientation="left" stroke="hsl(var(--primary))" />
          <YAxis yAxisId="right" orientation="right" stroke="hsl(var(--destructive))" />
          <Tooltip content={<ChartTooltipContent />} />
          <Legend />
          <Bar yAxisId="left" dataKey="feed" fill="hsl(var(--primary))" radius={4} />
          <Bar yAxisId="right" dataKey="mortality" fill="hsl(var(--destructive))" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
