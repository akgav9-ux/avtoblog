import { NextRequest, NextResponse } from "next/server";

type KladrParent = { name?: string; type?: string; typeShort?: string };
type KladrItem = {
  id?: string;
  name?: string;
  type?: string;
  typeShort?: string;
  contentType?: string;
  parents?: KladrParent[];
};
type KladrResponse = { result?: KladrItem[] };

export const runtime = "nodejs";

async function searchKladr(query: string, contentType: "city" | "district") {
  const url = new URL("https://kladr-api.ru/api.php");
  url.searchParams.set("query", query);
  url.searchParams.set("contentType", contentType);
  url.searchParams.set("withParent", "1");
  url.searchParams.set("limit", "20");

  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 3600 },
  });
  if (!response.ok) throw new Error(`Address provider returned ${response.status}`);
  const payload = (await response.json()) as KladrResponse;
  return (payload.result ?? []).filter((item) => item.id && item.name && item.id !== "Free");
}

export async function GET(request: NextRequest) {
  const query = (request.nextUrl.searchParams.get("q") ?? "").trim().slice(0, 80);
  if (query.length < 2) return NextResponse.json({ results: [] });

  try {
    const [cities, districts] = await Promise.all([
      searchKladr(query, "city"),
      searchKladr(query, "district"),
    ]);

    const results = [...cities, ...districts].map((item) => {
      const parents = (item.parents ?? [])
        .filter((parent) => parent.name)
        .map((parent) => [parent.typeShort || parent.type, parent.name].filter(Boolean).join(" "))
        .reverse();
      const current = [item.typeShort || item.type, item.name].filter(Boolean).join(" ");
      const label = [current, ...parents].filter(Boolean).join(" · ");
      return { value: label, label, id: item.id, kind: item.contentType ?? "location" };
    });

    const unique = Array.from(new Map(results.map((item) => [item.id, item])).values());
    return NextResponse.json(
      { results: unique },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    );
  } catch {
    return NextResponse.json(
      { results: [], error: "Адресный справочник временно недоступен" },
      { status: 502 },
    );
  }
}
