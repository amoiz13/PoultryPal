"use client"

import { logs } from "@/lib/data";
import { format, subDays } from "date-fns";
import { Line, LineChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";

import {
  ChartContainer,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

interface TrendsChartProps {
  flockId: string;
  dataType: 'mortality' | 'consumption';
}

export function TrendsChart({ flockId, dataType }: TrendsChartProps) {
  const chartData = Array.from({ length: 30 }).map((_, i) => {
    const date = subDays(new Date(), 29 - i);
    const dateString = format(date, 'yyyy-MM-dd');
    
    const dailyMortality = logs
      .filter(l => l.flockId === flockId && l.type === 'mortality' && l.date === dateString)
      .reduce((sum, l) => sum + l.quantity, 0);

    const dailyFeed = logs
      .filter(l => l.flockId === flockId && l.type === 'feed' && l.date === dateString)
      .reduce((sum, l) => sum + l.quantity, 0);

    const dailyWater = logs
      .filter(l => l.flockId === flockId && l.type === 'water' && l.date === dateString)
      .reduce((sum, l) => sum + l.quantity, 0);

    return {
      date: format(date, 'MMM d'),
      mortality: dailyMortality,
      feed: Math.round(dailyFeed),
      water: Math.round(dailyWater),
    };
  });

  const chartConfig = {
    mortality: {
      label: "Mortality",
      color: "hsl(var(--destructive))",
    },
    feed: {
      label: "Feed (kg)",
      color: "hsl(var(--accent))",
    },
    water: {
        label: "Water (L)",
        color: "hsl(var(--primary))",
    }
  } satisfies ChartConfig;

  return (
    <ChartContainer config={chartConfig} className="h-[300px] w-full">
      <ResponsiveContainer>
        <LineChart data={chartData} margin={{ top: 20, right: 10, left: -10, bottom: 5 }}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="date"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value, index) => index % 5 === 0 ? value : ''}
          />
          <YAxis />
          <Tooltip content={<ChartTooltipContent />} />
          <Legend />
          {dataType === 'mortality' && (
            <Line type="monotone" dataKey="mortality" stroke={chartConfig.mortality.color} strokeWidth={2} dot={false} />
          )}
          {dataType === 'consumption' && (
            <>
              <Line type="monotone" dataKey="feed" stroke={chartConfig.feed.color} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="water" stroke={chartConfig.water.color} strokeWidth={2} dot={false} />
            </>
          )}
        </LineChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
