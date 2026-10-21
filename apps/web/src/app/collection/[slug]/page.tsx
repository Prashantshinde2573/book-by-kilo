import Page from "@/views/CategoryPage";
import { getStorefrontBooks } from "@/lib/catalogue";
export default async function RoutePage() {
  return <Page allBooks={await getStorefrontBooks()} type="collection" />;
}
