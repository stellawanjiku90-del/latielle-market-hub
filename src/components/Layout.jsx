import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import GlobalHeader from "./GlobalHeader";
import Footer from "./Footer";
import HelpChatWidget from "./HelpChatWidget";
import MobileBottomNav from "./MobileBottomNav";

export default function Layout() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  return (
    <div className="min-h-screen flex flex-col font-body">
      <GlobalHeader />
      <main
        className="flex-1 page-transition"
        key={location.pathname}
        style={{ paddingTop: "calc(1rem + env(safe-area-inset-top, 0px))" }}
      >
        <Outlet />
      </main>
      <Footer />
      <HelpChatWidget />
      <MobileBottomNav />
    </div>
  );
}
