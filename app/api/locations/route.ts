import { NextResponse } from "next/server";
import { BD_LOCATIONS } from "@/scripts/seed/data/locations";
import { getStoresList } from "@/server/queries/catalog";

export async function GET() {
  const stores = await getStoresList();
  return NextResponse.json({
    divisions: BD_LOCATIONS,
    stores,
  });
}
