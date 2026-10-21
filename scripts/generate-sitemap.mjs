import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, "../public");

const BASE_URL = "https://books-by-kilo.netlify.app";

const staticRoutes = [
  "",
  "/catalogue",
  "/cart",
  "/checkout",
  "/about",
  "/contact",
  "/faq",
  "/bulk-purchase",
  "/surprise-stack",
  "/orders",
  "/category/children-books",
  "/category/fiction",
  "/category/non-fiction",
  "/category/classic-books",
  "/category/teen-fiction",
  "/category/coffee-table-books",
  "/category/history",
  "/category/business",
  "/category/biography",
  "/collection/brand-new-books",
  "/collection/premium-books",
  "/collection/bestsellers",
  "/collection/new-arrivals",
  "/collection/extra-discount",
  "/collection/top-10-books",
  "/language/english",
  "/language/hindi",
  "/language/marathi",
  "/language/bengali",
  "/language/gujarati",
  "/language/tamil",
];

function generateBookSlug(title, id) {
  const safeTitle = (title || "book")
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
  return `${safeTitle}-${id}`;
}

async function run() {
  const booksPath = path.resolve(publicDir, "data/books.json");
  const catalogPath = path.resolve(publicDir, "catalog.json");

  let books = [];
  if (fs.existsSync(booksPath)) {
    books = JSON.parse(fs.readFileSync(booksPath, "utf-8"));
  } else if (fs.existsSync(catalogPath)) {
    books = JSON.parse(fs.readFileSync(catalogPath, "utf-8"));
  }

  const today = new Date().toISOString().split("T")[0];

  const xmlEntries = [];

  for (const route of staticRoutes) {
    xmlEntries.push(`  <url>
    <loc>${BASE_URL}${route}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route === "" ? "daily" : "weekly"}</changefreq>
    <priority>${route === "" ? "1.0" : "0.8"}</priority>
  </url>`);
  }

  for (const book of books.slice(0, 500)) {
    const slug = book.slug || generateBookSlug(book.title, book.id);
    xmlEntries.push(`  <url>
    <loc>${BASE_URL}/books/${slug}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`);
  }

  const sitemapContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries.join("\n")}
</urlset>`;

  const outputPath = path.resolve(publicDir, "sitemap.xml");
  fs.writeFileSync(outputPath, sitemapContent, "utf-8");
  console.log(`Generated sitemap with ${xmlEntries.length} entries at ${outputPath}`);
}

run();
