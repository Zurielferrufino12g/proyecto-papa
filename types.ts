
export type Language = 'es' | 'en' | 'pt';
export type Currency = 'Bs' | 'USD';

export interface PricingRule {
  month: string;
  cost: number; // Price per unit
  equivalentVolume: number; // Volume unit (e.g., 5L)
}

export interface ConsumptionData {
  daily: number;
  weekly: number;
  monthly: number;
  yearly: number;
}

export interface HistoryEntry {
  date: string;
  consumption: number;
  status: 'Normal' | 'Alto' | 'Bajo';
  cost: number;
}

export enum View {
  Dashboard = 'tablero',
  History = 'historial',
  Analysis = 'analisis',
  Settings = 'ajustes'
}
