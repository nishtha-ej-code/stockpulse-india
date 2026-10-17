import { NextRequest, NextResponse } from "next/server";
import { fetchIndianEquityNews } from "@/lib/newsService";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const symbol = searchParams.get("symbol") || "RELIANCE.NS";

    const news = await fetchIndianEquityNews(symbol);
    return NextResponse.json(news, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Failed to fetch Indian equity news.", symbol: "" },
      { status: 500 }
    );
  }
}
