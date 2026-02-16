"use client";

import { useState, useEffect } from 'react';
import type { Flock } from '@/lib/types';
import { getProactiveFlockAdvisory } from '@/lib/actions';
import type { ProactiveFlockAdvisoryOutput } from '@/ai/flows/proactive-flock-advisory';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, CheckCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { logs } from '@/lib/data';
import { differenceInDays, parseISO, format, subDays } from 'date-fns';
import { Badge } from '@/components/ui/badge';

export function AiAdvisory({ activeFlock }: { activeFlock: Flock }) {
    const [advisory, setAdvisory] = useState<ProactiveFlockAdvisoryOutput | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchAdvisory() {
            setLoading(true);

            const daysSinceStart = differenceInDays(new Date(), parseISO(activeFlock.startDate));

            const last7Days = Array.from({ length: 7 }).map((_, i) => format(subDays(new Date(), i), 'yyyy-MM-dd'));
            const recentLogs = logs.filter(log => log.flockId === activeFlock.id && last7Days.includes(log.date));

            const totalMortalityLast7Days = recentLogs
                .filter(log => log.type === 'mortality')
                .reduce((sum, log) => sum + log.quantity, 0);
            
            const totalFeedLast7Days = recentLogs
                .filter(log => log.type === 'feed')
                .reduce((sum, log) => sum + log.quantity, 0);

            const totalWaterLast7Days = recentLogs
                .filter(log => log.type === 'water')
                .reduce((sum, log) => sum + log.quantity, 0);

            const avgMortalityRate = activeFlock.currentBirdCount > 0 ? (totalMortalityLast7Days / 7 / activeFlock.currentBirdCount) * 100 : 0;
            const avgFeedPerBird = activeFlock.currentBirdCount > 0 ? (totalFeedLast7Days / 7) / activeFlock.currentBirdCount : 0;
            const avgWaterPerBird = activeFlock.currentBirdCount > 0 ? (totalWaterLast7Days / 7) / activeFlock.currentBirdCount : 0;
            const totalMortalityPercentage = ((activeFlock.initialBirdCount - activeFlock.currentBirdCount) / activeFlock.initialBirdCount) * 100;

            const input = {
                flockName: activeFlock.name,
                daysSinceStart: daysSinceStart,
                currentBirdCount: activeFlock.currentBirdCount,
                initialBirdCount: activeFlock.initialBirdCount,
                dailyMortalityRateLast7Days: parseFloat(avgMortalityRate.toFixed(3)),
                totalMortalityPercentage: parseFloat(totalMortalityPercentage.toFixed(2)),
                averageFeedPerBirdLast7Days: parseFloat(avgFeedPerBird.toFixed(3)),
                averageWaterPerBirdLast7Days: parseFloat(avgWaterPerBird.toFixed(3)),
            };
            
            const result = await getProactiveFlockAdvisory(input);
            setAdvisory(result);
            setLoading(false);
        }

        if (activeFlock) {
            fetchAdvisory();
        }
    }, [activeFlock]);

    if (loading) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-4 w-2/3" />
            </div>
        );
    }
    
    if (!advisory || !advisory.anomalyDetected) {
        return (
            <Alert className="bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertTitle className="text-green-800 dark:text-green-300">All Systems Normal</AlertTitle>
                <AlertDescription className="text-green-700 dark:text-green-400">
                    {advisory?.explanation || "No anomalies detected in the flock's recent activity. Keep up the good work!"}
                </AlertDescription>
            </Alert>
        );
    }
    
    const severityVariant = {
        low: 'default',
        medium: 'destructive',
        high: 'destructive',
        critical: 'destructive',
        none: 'default'
    }[advisory.severity] as "default" | "destructive" | null | undefined;
    
    const severityBadgeVariant = {
        low: 'secondary',
        medium: 'default',
        high: 'destructive',
        critical: 'destructive',
        none: 'secondary'
    }[advisory.severity] as "default" | "secondary" | "destructive" | "outline" | null | undefined;


    return (
        <Alert variant={severityVariant}>
            <Bot className="h-4 w-4" />
            <AlertTitle className="flex items-center gap-2">
                Anomaly Detected <Badge variant={severityBadgeVariant}>{advisory.severity}</Badge>
            </AlertTitle>
            <AlertDescription>
                <p className="mb-3">{advisory.explanation}</p>
                <h4 className="font-semibold mb-2">Suggestions:</h4>
                <ul className="list-disc pl-5 space-y-1">
                    {advisory.suggestions.map((suggestion, index) => (
                        <li key={index}>{suggestion}</li>
                    ))}
                </ul>
            </AlertDescription>
        </Alert>
    );
}
