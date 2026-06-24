// Mock sales data inspired by Kaggle FMCG/Retail datasets
// Monthly sales records for 2022, 2023, 2024

import { YearlyData } from "@/types";

const categories = [
  "Electronics",
  "Clothing",
  "Home & Garden",
  "Food & Beverage",
  "Health & Beauty",
  "Sports & Outdoors",
  "Books & Media",
  "Toys & Games",
  "Automotive",
  "Office Supplies",
  "Pet Supplies",
  "Jewelry",
];

export const salesData: YearlyData[] = [
  {
    year: 2022,
    data: [
      { month: "Jan", sales: 42350, orders: 1245, profit: 8470, category: categories[0] },
      { month: "Feb", sales: 38900, orders: 1102, profit: 7780, category: categories[1] },
      { month: "Mar", sales: 51200, orders: 1456, profit: 10240, category: categories[2] },
      { month: "Apr", sales: 47800, orders: 1389, profit: 9560, category: categories[3] },
      { month: "May", sales: 55600, orders: 1598, profit: 11120, category: categories[4] },
      { month: "Jun", sales: 62100, orders: 1734, profit: 12420, category: categories[5] },
      { month: "Jul", sales: 68400, orders: 1889, profit: 13680, category: categories[6] },
      { month: "Aug", sales: 64200, orders: 1756, profit: 12840, category: categories[7] },
      { month: "Sep", sales: 58300, orders: 1612, profit: 11660, category: categories[8] },
      { month: "Oct", sales: 71500, orders: 1945, profit: 14300, category: categories[9] },
      { month: "Nov", sales: 89200, orders: 2456, profit: 17840, category: categories[10] },
      { month: "Dec", sales: 95800, orders: 2734, profit: 19160, category: categories[11] },
    ],
  },
  {
    year: 2023,
    data: [
      { month: "Jan", sales: 48900, orders: 1389, profit: 10758, category: categories[0] },
      { month: "Feb", sales: 44200, orders: 1256, profit: 9724, category: categories[1] },
      { month: "Mar", sales: 58700, orders: 1623, profit: 12914, category: categories[2] },
      { month: "Apr", sales: 54300, orders: 1534, profit: 11946, category: categories[3] },
      { month: "May", sales: 63800, orders: 1789, profit: 14036, category: categories[4] },
      { month: "Jun", sales: 71200, orders: 1956, profit: 15664, category: categories[5] },
      { month: "Jul", sales: 78500, orders: 2134, profit: 17270, category: categories[6] },
      { month: "Aug", sales: 73400, orders: 1987, profit: 16148, category: categories[7] },
      { month: "Sep", sales: 66800, orders: 1823, profit: 14696, category: categories[8] },
      { month: "Oct", sales: 82100, orders: 2234, profit: 18062, category: categories[9] },
      { month: "Nov", sales: 102400, orders: 2789, profit: 22528, category: categories[10] },
      { month: "Dec", sales: 110500, orders: 3102, profit: 24310, category: categories[11] },
    ],
  },
  {
    year: 2024,
    data: [
      { month: "Jan", sales: 56200, orders: 1567, profit: 13488, category: categories[0] },
      { month: "Feb", sales: 51800, orders: 1423, profit: 12432, category: categories[1] },
      { month: "Mar", sales: 67300, orders: 1834, profit: 16152, category: categories[2] },
      { month: "Apr", sales: 62500, orders: 1723, profit: 15000, category: categories[3] },
      { month: "May", sales: 74100, orders: 2012, profit: 17784, category: categories[4] },
      { month: "Jun", sales: 82800, orders: 2234, profit: 19872, category: categories[5] },
      { month: "Jul", sales: 91200, orders: 2445, profit: 21888, category: categories[6] },
      { month: "Aug", sales: 85600, orders: 2289, profit: 20544, category: categories[7] },
      { month: "Sep", sales: 77900, orders: 2098, profit: 18696, category: categories[8] },
      { month: "Oct", sales: 95400, orders: 2567, profit: 22896, category: categories[9] },
      { month: "Nov", sales: 118900, orders: 3198, profit: 28536, category: categories[10] },
      { month: "Dec", sales: 128500, orders: 3489, profit: 30840, category: categories[11] },
    ],
  },
];

export const CHART_COLORS = {
  primary: "#06b6d4",    // cyan-500
  secondary: "#8b5cf6",  // violet-500
  tertiary: "#f59e0b",   // amber-500
  success: "#10b981",    // emerald-500
  danger: "#ef4444",     // red-500
  info: "#3b82f6",       // blue-500
  pink: "#ec4899",       // pink-500
  orange: "#f97316",     // orange-500
  teal: "#14b8a6",       // teal-500
  indigo: "#6366f1",     // indigo-500
  lime: "#84cc16",       // lime-500
  rose: "#f43f5e",       // rose-500
};

export const PIE_COLORS = [
  CHART_COLORS.primary,
  CHART_COLORS.secondary,
  CHART_COLORS.tertiary,
  CHART_COLORS.success,
  CHART_COLORS.danger,
  CHART_COLORS.info,
  CHART_COLORS.pink,
  CHART_COLORS.orange,
  CHART_COLORS.teal,
  CHART_COLORS.indigo,
  CHART_COLORS.lime,
  CHART_COLORS.rose,
];

export const YEAR_COLORS: Record<number, string> = {
  2022: CHART_COLORS.tertiary,
  2023: CHART_COLORS.secondary,
  2024: CHART_COLORS.primary,
};
