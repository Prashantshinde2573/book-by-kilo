import { getStorefrontBooks } from "@/lib/catalogue";
export async function GET() {
  return Response.json(await getStorefrontBooks(), { headers: { "Cache-Control": "public, max-age=60" } });
}
