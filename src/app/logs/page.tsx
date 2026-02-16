import { AppLayout } from "@/components/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LogForm } from "@/components/logs/log-form";
import { RecentLogs } from "@/components/logs/recent-logs";
import { flocks } from "@/lib/data";

export default function LogsPage() {
    const activeFlock = flocks.find(f => f.status === 'active');
    
    return (
        <AppLayout>
            <div className="flex flex-col gap-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight font-headline">Activity Logs</h1>
                    <p className="text-muted-foreground">Record daily activities for your active flock.</p>
                </div>

                <div className="grid gap-8 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                         <Card>
                            <CardHeader>
                                <CardTitle>Add New Log</CardTitle>
                                <CardDescription>Select a log type and enter the details for '{activeFlock?.name || 'N/A'}'.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {activeFlock ? <LogForm /> : <p>No active flock available to add logs.</p>}
                            </CardContent>
                        </Card>
                    </div>
                    <div className="lg:col-span-3">
                       <Card>
                            <CardHeader>
                                <CardTitle>Recent Entries</CardTitle>
                                <CardDescription>A list of the most recent logs for your active flock.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {activeFlock ? <RecentLogs flockId={activeFlock.id} /> : <p>No active flock to show logs.</p>}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
