import Page from "@/views/CataloguePage";
import { getStorefrontBooks } from "@/lib/catalogue";
export default async function RoutePage() {
  return <Page allBooks={await getStorefrontBooks()} />;
}
