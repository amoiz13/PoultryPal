export interface Flock {
  id: string;
  name: string;
  startDate: string; // YYYY-MM-DD
  initialBirdCount: number;
  currentBirdCount: number;
  status: 'active' | 'archived';
  totalFeedUsed: number; // in kg
  totalWaterUsed: number; // in liters
}

export interface Log {
  id: string;
  flockId: string;
  type: 'feed' | 'mortality' | 'water' | 'equipment';
  quantity: number;
  date: string; // YYYY-MM-DD
  notes?: string;
}

export interface FarmSettings {
  farmName: string;
  location?: string;
  idealTemperature?: number;
  idealHumidity?: number;
  feedCost?: number; // per kg
}
