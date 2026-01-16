export interface Order {
  id: string;
  customerName: string;
  customerType: string;
  customerInitials: string;
  customerColorBg: string;
  customerColorText: string;
  itemsSummary: string;
  itemsSubtitle: string;
  qualityGrade: 'A' | 'B' | 'C';
  timer: string;
  timerColorBg: string;
  timerColorText: string;
  timerBorder: string;
  status: 'Pending' | 'Processing' | 'Dispatched';
}

export interface Product {
  id: string;
  name: string;
  image: string;
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  soldCount: number;
  unit: string;
}

export interface KPI {
  title: string;
  value: string;
  icon: string;
  // trend removed as requested
  subtext?: string;
  highlight?: boolean;
  valueColor?: string;
}

export interface InventoryStats {
  healthy: number;
  low: number;
  out: number;
}