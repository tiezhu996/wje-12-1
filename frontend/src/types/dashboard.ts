export interface IndicatorMetric {
  key: string;
  name: string;
  value: number;
  unit: string;
  isAbnormal: boolean;
}

export interface PatientLatestIndicators {
  date: string;
  metrics: IndicatorMetric[];
}

export interface Patient {
  id: number;
  name: string;
  diseases: string[];
  doctor: string;
  risk: string;
  confirmedDate: string;
  medications: string[];
  latestIndicators: PatientLatestIndicators | null;
}

export interface Indicator {
  date: string;
  sbp: number;
  dbp: number;
  glucose: number;
  heartRate: number;
}

export interface DashboardData {
  patients: Patient[];
  indicators: Indicator[];
  followups: Array<{ patient: string; dueDate: string; template: string; status: string }>;
  education: Array<{ category: string; title: string }>;
  alerts: Array<{ patient: string; message: string; level: string }>;
  adherence: { taken: number; missed: number };
  qualityReport: { managedPatients: number; followupRate: number; alertClosedRate: number };
}
