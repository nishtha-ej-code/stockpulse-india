import { NextRequest, NextResponse } from "next/server";
import { fetchStockData } from "@/lib/stockService";
import { TimeRange } from "@/types/stock";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get("symbol");
    const rawRange = searchParams.get("range") || "7d";
    const range: TimeRange = ["7d", "1y", "10y"].includes(rawRange)
      ? (rawRange as TimeRange)
      : "7d";

    if (!symbol || !symbol.trim()) {
      return NextResponse.json(
        {
          error: "Stock symbol is required (e.g., /api/stock?symbol=RELIANCE.NS&range=7d)",
          symbol: "",
          statusCode: 400,
        },
        { status: 400 }
      );
    }

    const stockData = await fetchStockData(symbol, range);
    return NextResponse.json(stockData, { status: 200 });
  } catch (error: any) {
    const message = error?.message || "Failed to fetch Indian stock data.";
    return NextResponse.json(
      {
        error: message,
        symbol: request.nextUrl.searchParams.get("symbol") || "",
        statusCode: 404,
      },
      { status: 404 }
    );
  }
}
