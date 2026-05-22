import { NextResponse } from "next/server";

import { getHeroData } from "@/lib/hero/get-hero-data";

export const dynamic = "force-static";

export const GET = async () => {
  return NextResponse.json(await getHeroData());
};
