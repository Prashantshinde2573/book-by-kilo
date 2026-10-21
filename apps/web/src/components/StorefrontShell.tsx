"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FiCheck } from "react-icons/fi";
import { useAppContext } from "@/context/AppContext";
import Header from "./Header";
import Footer from "./Footer";
import NewsChannelsBentoSection from "./NewsChannelsBentoSection";
import CartDrawer from "./CartDrawer";
export function StorefrontShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { toast } = useAppContext();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname]);
  return <div className="app-shell"><Header /><main className="main-content">{children}</main><NewsChannelsBentoSection /><Footer /><CartDrawer />{toast && <div className="toast"><FiCheck />{toast}</div>}</div>;
}
