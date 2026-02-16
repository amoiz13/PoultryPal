import type { Flock, Log, FarmSettings } from './types';
import { subDays, format } from 'date-fns';

export const farmSettings: FarmSettings = {
  farmName: "Sunrise Farms",
  feedCost: 0.75, // $0.75 per kg
  idealTemperature: 24,
  idealHumidity: 60,
};

// Calculate total mortality for the active flock from logs
const mortalityLogsForActiveFlock = Array.from({ length: 42 }, (_, i) => {
    const quantity = Math.random() > 0.8 ? (i > 5 ? Math.floor(Math.random() * 2) + 1 : 1) : 0;
    return {
        id: `log_mort_${i}`,
        flockId: 'flock_01',
        type: 'mortality' as const,
        quantity: quantity,
        date: format(subDays(new Date(), 41 - i), 'yyyy-MM-dd'),
        notes: quantity > 1 ? 'Culled due to leg weakness' : undefined,
    }
}).filter(log => log.quantity > 0);

const totalMortality = mortalityLogsForActiveFlock.reduce((sum, log) => sum + log.quantity, 0);
const initialBirdCountActive = 1000;
const currentBirdCountActive = initialBirdCountActive - totalMortality;

const feedLogsForActiveFlock = Array.from({ length: 42 }, (_, i) => ({
    id: `log_feed_${i}`,
    flockId: 'flock_01',
    type: 'feed' as const,
    quantity: 35 + i * 1.5 + (Math.random() - 0.5) * 5,
    date: format(subDays(new Date(), 41 - i), 'yyyy-MM-dd'),
}));
const totalFeedUsedActive = feedLogsForActiveFlock.reduce((sum, log) => sum + log.quantity, 0);

const waterLogsForActiveFlock = Array.from({ length: 42 }, (_, i) => ({
    id: `log_water_${i}`,
    flockId: 'flock_01',
    type: 'water' as const,
    quantity: 70 + i * 3 + (Math.random() - 0.5) * 10,
    date: format(subDays(new Date(), 41 - i), 'yyyy-MM-dd'),
}));
const totalWaterUsedActive = waterLogsForActiveFlock.reduce((sum, log) => sum + log.quantity, 0);

export const flocks: Flock[] = [
  {
    id: 'flock_01',
    name: 'Broiler Batch 5',
    startDate: format(subDays(new Date(), 42), 'yyyy-MM-dd'),
    initialBirdCount: initialBirdCountActive,
    currentBirdCount: currentBirdCountActive,
    status: 'active',
    totalFeedUsed: Math.round(totalFeedUsedActive),
    totalWaterUsed: Math.round(totalWaterUsedActive),
  },
  {
    id: 'flock_02',
    name: 'Broiler Batch 4',
    startDate: format(subDays(new Date(), 98), 'yyyy-MM-dd'),
    initialBirdCount: 1000,
    currentBirdCount: 945, // Final count before archive
    status: 'archived',
    totalFeedUsed: 1550,
    totalWaterUsed: 3100,
  },
  {
    id: 'flock_03',
    name: 'Layer Batch 2',
    startDate: format(subDays(new Date(), 200), 'yyyy-MM-dd'),
    initialBirdCount: 500,
    currentBirdCount: 480, // Final count before archive
    status: 'archived',
    totalFeedUsed: 4000,
    totalWaterUsed: 8000,
  }
];

export const logs: Log[] = [
  ...mortalityLogsForActiveFlock,
  ...feedLogsForActiveFlock,
  ...waterLogsForActiveFlock,
  {
    id: 'log_equip_1',
    flockId: 'flock_01',
    type: 'equipment',
    quantity: 1,
    date: format(subDays(new Date(), 10), 'yyyy-MM-dd'),
    notes: 'Feeder line in section 3 clogged. Cleaned and tested.'
  },

  // Logs for an archived flock
  ...Array.from({ length: 50 }, (_, i) => ({
    id: `log_arch_mort_${i}`,
    flockId: 'flock_02',
    type: 'mortality' as const,
    quantity: Math.random() > 0.85 ? 1 : 0,
    date: format(subDays(new Date(), 97 - i), 'yyyy-MM-dd'),
  })).filter(l=> l.quantity > 0),
   ...Array.from({ length: 50 }, (_, i) => ({
    id: `log_arch_feed_${i}`,
    flockId: 'flock_02',
    type: 'feed' as const,
    quantity: 30 + i * 1.2,
    date: format(subDays(new Date(), 97 - i), 'yyyy-MM-dd'),
  })),
   ...Array.from({ length: 50 }, (_, i) => ({
    id: `log_arch_water_${i}`,
    flockId: 'flock_02',
    type: 'water' as const,
    quantity: 60 + i * 2.5,
    date: format(subDays(new Date(), 97 - i), 'yyyy-MM-dd'),
  })),
];
