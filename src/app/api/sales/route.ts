// API Route: /api/sales — serves mock sales data with filtering
import { NextRequest, NextResponse } from "next/server";
import { salesData } from "@/data/salesData";
import { SalesApiResponse, YearlyData } from "@/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const yearParam = searchParams.get("year");
  const thresholdParam = searchParams.get("threshold");

  let data: YearlyData[] = [...salesData];

  // Filter by year
  if (yearParam && yearParam !== "all") {
    const year = parseInt(yearParam);
    data = data.filter((d) => d.year === year);
  }

  // Filter by threshold
  if (thresholdParam) {
    const threshold = parseFloat(thresholdParam);
    data = data.map((yearData) => ({
      ...yearData,
      data: yearData.data.filter((record) => record.sales > threshold),
    }));
  }

  const totalRecords = data.reduce((sum, yd) => sum + yd.data.length, 0);

  const response: SalesApiResponse = {
    success: true,
    data,
    totalRecords,
  };

  return NextResponse.json(response);
}
