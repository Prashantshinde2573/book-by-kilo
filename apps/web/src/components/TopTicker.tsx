"use client";
import { Link } from "@/lib/navigation";
import { FaStar } from "react-icons/fa";
import { FiBookOpen, FiTruck } from "react-icons/fi";

const TICKER_ITEMS = [
  {
    icon: <FaStar className="ticker-icon ticker-star" />,
    prefix: "Google Rating: ",
    highlight: "4.8/5.0",
    suffix: "",
    link: "/about",
    ariaLabel: "Google Rating: 4.8 out of 5.0",
  },
  {
    icon: <FiBookOpen className="ticker-icon ticker-book" />,
    prefix: "Up to ",
    highlight: "90% OFF",
    suffix: " on Books",
    link: "/catalogue",
    ariaLabel: "Up to 90% OFF on Books",
  },
  {
    icon: <FiTruck className="ticker-icon ticker-truck" />,
    prefix: "",
    highlight: "Pan-India Delivery",
    suffix: "",
    link: "/faq",
    ariaLabel: "Pan-India Delivery",
  },
];

export default function TopTicker({ isScrolled }: { isScrolled?: boolean }) {
  const groupCopies = [0, 1, 2, 3];

  return (
    <div
      className={`top-ticker-bar ${isScrolled ? "is-collapsed" : ""}`}
      role="region"
      aria-label="Promotions and Announcements"
      aria-hidden={isScrolled ? "true" : undefined}
    >
      <div className="ticker-edge-fade left" aria-hidden="true" />

      <div className="top-ticker-marquee">
        <div className="top-ticker-track">
          {/* Primary Track Set */}
          <div className="top-ticker-group">
            {groupCopies.map((gIdx) =>
              TICKER_ITEMS.map((item, idx) => (
                <div key={`g1-${gIdx}-${idx}`} className="top-ticker-item-wrap">
                  <Link
                    to={item.link}
                    className="top-ticker-item"
                    aria-label={item.ariaLabel}
                    tabIndex={isScrolled ? -1 : 0}
                  >
                    <span className="ticker-icon-wrap" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span className="ticker-text">
                      {item.prefix}
                      <strong className="ticker-highlight">{item.highlight}</strong>
                      {item.suffix}
                    </span>
                  </Link>
                  <span className="ticker-divider" aria-hidden="true">•</span>
                </div>
              ))
            )}
          </div>

          {/* Duplicate Track Set for continuous seamless infinite loop */}
          <div className="top-ticker-group" aria-hidden="true">
            {groupCopies.map((gIdx) =>
              TICKER_ITEMS.map((item, idx) => (
                <div key={`g2-${gIdx}-${idx}`} className="top-ticker-item-wrap">
                  <Link to={item.link} className="top-ticker-item" tabIndex={-1}>
                    <span className="ticker-icon-wrap">
                      {item.icon}
                    </span>
                    <span className="ticker-text">
                      {item.prefix}
                      <strong className="ticker-highlight">{item.highlight}</strong>
                      {item.suffix}
                    </span>
                  </Link>
                  <span className="ticker-divider">•</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="ticker-edge-fade right" aria-hidden="true" />
    </div>
  );
}
