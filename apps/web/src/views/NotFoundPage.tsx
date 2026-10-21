"use client";
import { useEffect } from "react";
import { Link } from "@/lib/navigation";
import { FiHome, FiShoppingBag, FiCompass, FiArrowRight, FiBookOpen } from "react-icons/fi";

export default function NotFoundPage() {
  useEffect(() => {
    document.title = "Page Not Found | Books By Kilo";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const quickLinks = [
    { label: "Bestseller Books", path: "/collection/bestsellers" },
    { label: "Children's Books", path: "/category/children-books" },
    { label: "Classic Literature", path: "/collection/classics" },
    { label: "Surprise Stacks", path: "/surprise-stack" },
    { label: "Under ₹199 Deals", path: "/collection/under-199" },
  ];

  return (
    <div className="not-found-page static-page">
      {/* Editorial Header Banner matching site design */}
      <div className="page-header-banner">
        <span className="catalog-kicker">404 ERROR</span>
        <h1 className="catalog-title">Page Not Found</h1>
        <p className="catalog-desc">
          The page or book collection you're looking for seems to have wandered off our shelves.
        </p>
      </div>

      <div className="not-found-container">
        <div className="not-found-card">
          {/* Stylized Brand 404 Illustration & Typography */}
          <div className="not-found-graphic">
            <span className="not-found-num">4</span>
            <div className="not-found-book-icon-wrap">
              <FiBookOpen className="not-found-book-icon" />
            </div>
            <span className="not-found-num">4</span>
          </div>

          <h2 className="not-found-headline">Lost in the Stacks?</h2>
          <p className="not-found-message">
            We couldn't find the exact page you requested. It might have been moved, renamed, or temporarily checked out by another reader.
          </p>

          {/* Primary Action Buttons */}
          <div className="not-found-actions">
            <Link to="/" className="cta not-found-cta">
              <FiHome /> Back to Home
            </Link>
            <Link to="/catalogue" className="secondary not-found-secondary">
              <FiShoppingBag /> Explore All Books
            </Link>
          </div>

          {/* Quick Category Discovery Pills */}
          <div className="not-found-quicklinks-section">
            <span className="not-found-quicklinks-label">
              <FiCompass style={{ verticalAlign: "-2px", marginRight: "5px" }} />
              Or explore popular collections:
            </span>
            <div className="not-found-pills-wrap">
              {quickLinks.map((item) => (
                <Link key={item.path} to={item.path} className="not-found-pill">
                  <span>{item.label}</span>
                  <FiArrowRight className="not-found-pill-arrow" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
