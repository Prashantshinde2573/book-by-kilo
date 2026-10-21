import Page from "@/views/ProductPage";
import { getStorefrontBooks } from "@/lib/catalogue";
export default async function RoutePage() {
  return <Page allBooks={await getStorefrontBooks()} />;
}
