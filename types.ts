
export enum ViewType {
  PANEL = 'PANEL',
  FLOTA = 'FLOTA',
  METRICAS = 'METRICAS'
}

export interface DayData {
  day: string;
  value: number;
  total: number;
}

export interface TableRow {
  range: string;
  ftvm: number;
  dlg: number;
  status: 'red' | 'amber' | 'emerald';
}
