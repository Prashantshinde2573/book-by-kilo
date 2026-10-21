import Page from "@/views/WishlistPage";
import { getStorefrontBooks } from "@/lib/catalogue";
export default async function RoutePage() {
  return <Page allBooks={await getStorefrontBooks()} />;
}
