// Sales data types for the dashboard

export interface SalesRecord {
  month: string;
  sales: number;
  orders: number;
  profit: number;
  category: string;
}

export interface YearlyData {
  year: number;
  data: SalesRecord[];
}

export interface SalesApiResponse {
  success: boolean;
  data: YearlyData[];
  totalRecords: number;
}

export type ChartType = "bar" | "line" | "pie";

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  avgMonthlySales: number;
  yoyGrowth: number;
  totalProfit: number;
  profitMargin: number;
}
