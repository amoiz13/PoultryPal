import { AppLayout } from "@/components/app-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { flocks } from "@/lib/data";
import { differenceInDays, parseISO } from "date-fns";
import { Bird, ShieldCheck, Droplets, Percent, Wheat } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { AiAdvisory } from "@/components/dashboard/ai-advisory";

export default function DashboardPage() {
  const activeFlock = flocks.find(f => f.status === 'active');

  if (!activeFlock) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-full">
          <Card>
            <CardHeader>
              <CardTitle>No Active Flock</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Please create or activate a flock to see the dashboard.</p>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    );
  }

  const daysSinceStart = differenceInDays(new Date(), parseISO(activeFlock.startDate));
  const mortalityPercent = ((activeFlock.initialBirdCount - activeFlock.currentBirdCount) / activeFlock.initialBirdCount) * 100;
  const feedPerBird = activeFlock.currentBirdCount > 0 ? activeFlock.totalFeedUsed / activeFlock.currentBirdCount : 0;

  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Dashboard</h1>
            <p className="text-muted-foreground">Overview for active flock: {activeFlock.name}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard 
            title="Birds Remaining" 
            value={activeFlock.currentBirdCount.toLocaleString()} 
            icon={Bird} 
            description={`${activeFlock.initialBirdCount.toLocaleString()} initially`}
          />
          <MetricCard 
            title="Health Status"
            value={`${(100 - mortalityPercent).toFixed(2)}%`}
            icon={ShieldCheck}
            description="Survival rate"
          />
          <MetricCard 
            title="Total Feed" 
            value={`${activeFlock.totalFeedUsed.toLocaleString()} kg`} 
            icon={Wheat} 
            description={`~${feedPerBird.toFixed(2)} kg/bird`}
          />
          <MetricCard 
            title="Total Water" 
            value={`${activeFlock.totalWaterUsed.toLocaleString()} L`} 
            icon={Droplets}
            description={`${daysSinceStart} days old`}
          />
        </div>
        <div className="grid gap-4 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Mortality & Feed Overview (Last 14 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <OverviewChart flockId={activeFlock.id} />
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                  <CardTitle>AI Advisory</CardTitle>
              </CardHeader>
              <CardContent>
                  <AiAdvisory activeFlock={activeFlock} />
              </CardContent>
            </Card>
        </div>
      </div>
    </AppLayout>
  );
}
