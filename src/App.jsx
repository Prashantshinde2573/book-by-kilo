import { useEffect, useMemo, Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { FiCheck } from "react-icons/fi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { AppProvider, useAppContext } from "./context/AppContext";
import { books, getNormalizedBook } from "./data/books";
import { useBooks } from "./features/catalogue/hooks";

import Header from "./components/Header";
import Footer from "./components/Footer";
import NewsChannelsBentoSection from "./components/NewsChannelsBentoSection";
import CartDrawer from "./components/CartDrawer";

// Lazy-loaded routes for code-splitting and performance
const HomePage = lazy(() => import("./pages/HomePage"));
const CataloguePage = lazy(() => import("./pages/CataloguePage"));
const CategoryPage = lazy(() => import("./pages/CategoryPage"));
const ProductPage = lazy(() => import("./pages/ProductPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const MyOrdersPage = lazy(() => import("./pages/MyOrdersPage"));
const WishlistPage = lazy(() => import("./pages/WishlistPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const FaqPage = lazy(() => import("./pages/FaqPage"));
const BulkPurchasePage = lazy(() => import("./pages/BulkPurchasePage"));
const SurpriseStackPage = lazy(() => import("./pages/SurpriseStackPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 10,
      gcTime: 1000 * 60 * 60,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// ─── Data loader ─────────────────────────────────────────────────────────────

function useAllBooks() {
  const { data: remoteBooks } = useBooks();

  return useMemo(() => {
    if (remoteBooks && remoteBooks.length > 0) {
      return remoteBooks;
    }
    return books.map((b) => getNormalizedBook(b));
  }, [remoteBooks]);
}

// ─── Scroll restoration ───────────────────────────────────────────────────────

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

// ─── Toast component ─────────────────────────────────────────────────────────

function Toast() {
  const { toast } = useAppContext();
  if (!toast) return null;
  return (
    <div className="toast">
      <FiCheck /> {toast}
    </div>
  );
}

// ─── Inner app (inside AppProvider, has access to context) ────────────────────

function InnerApp() {
  const allBooks = useAllBooks();

  return (
    <div className="app-shell">
      <Header />
      <ScrollToTop />
      <main className="main-content">
        <Suspense fallback={<div className="page-route-fallback" style={{ minHeight: "60vh" }} />}>
          <Routes>
            <Route path="/" element={<HomePage allBooks={allBooks} />} />
            <Route path="/books" element={<CataloguePage allBooks={allBooks} />} />
            <Route path="/books/:slug" element={<ProductPage allBooks={allBooks} />} />
            <Route path="/catalogue" element={<CataloguePage allBooks={allBooks} />} />
            <Route path="/shop" element={<CataloguePage allBooks={allBooks} />} />
            <Route path="/category/surprise-stack" element={<SurpriseStackPage />} />
            <Route path="/category/:slug" element={<CategoryPage allBooks={allBooks} type="category" />} />
            <Route path="/collection/:slug" element={<CategoryPage allBooks={allBooks} type="collection" />} />
            <Route path="/language/:slug" element={<CategoryPage allBooks={allBooks} type="language" />} />
            <Route path="/product/:id" element={<ProductPage allBooks={allBooks} />} />
            <Route path="/search" element={<SearchPage allBooks={allBooks} />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<MyOrdersPage />} />
            <Route path="/my-orders" element={<MyOrdersPage />} />
            <Route path="/wishlist" element={<WishlistPage allBooks={allBooks} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/bulk-purchase" element={<BulkPurchasePage />} />
            <Route path="/surprise-stack" element={<SurpriseStackPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <NewsChannelsBentoSection />
      <Footer />
      <CartDrawer />
      <Toast />
    </div>
  );
}

// ─── Root export ──────────────────────────────────────────────────────────────

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <InnerApp />
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
