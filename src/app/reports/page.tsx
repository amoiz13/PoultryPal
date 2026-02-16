import { AppLayout } from "@/components/app-layout";
import { PerformanceSummary } from "@/components/reports/performance-summary";
import { TrendsChart } from "@/components/reports/trends-chart";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { flocks } from "@/lib/data";

export default function ReportsPage() {
  const activeFlock = flocks.find(flock => flock.status === 'active');
  
  return (
    <AppLayout>
      <div className="flex flex-col gap-8">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Reports & Trends</h1>
            <p className="text-muted-foreground">Analyze performance and trends across your flocks.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Flock Performance Summary</CardTitle>
            <CardDescription>An AI-generated summary of your active flock's performance.</CardDescription>
          </CardHeader>
          <CardContent>
            {activeFlock ? <PerformanceSummary flock={activeFlock} /> : <p>No active flock to generate a summary for.</p>}
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle>Mortality Trends</CardTitle>
                    <CardDescription>Daily mortality count for the active flock.</CardDescription>
                </CardHeader>
                <CardContent>
                    {activeFlock ? <TrendsChart flockId={activeFlock.id} dataType="mortality" /> : <p>No active flock selected.</p>}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Feed & Water Consumption</CardTitle>
                    <CardDescription>Daily feed (kg) and water (L) usage.</CardDescription>
                </CardHeader>
                <CardContent>
                    {activeFlock ? <TrendsChart flockId={activeFlock.id} dataType="consumption" /> : <p>No active flock selected.</p>}
                </CardContent>
            </Card>
        </div>

      </div>
    </AppLayout>
  );
}
