import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer bg-foreground text-background font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Link to="/" className="inline-flex items-center gap-2 font-heading font-bold" aria-label="LATIELLE home">
            <Shield className="h-5 w-5 text-[#C5A46D]" aria-hidden="true" />
            LATIELLE MARKET HUB
          </Link>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-background/75">
            <Link to="/terms" className="hover:text-background">Terms</Link>
            <Link to="/refund-policy" className="hover:text-background">Refunds</Link>
            <Link to="/privacy-policy" className="hover:text-background">Privacy</Link>
            <a href="mailto:realityofafrica2023@gmail.com" className="hover:text-background">Contact</a>
          </nav>
        </div>
        <div className="mt-4 border-t border-background/15 pt-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-xs text-background/55">
          <span>© {year} LATIELLE MARKET HUB</span>
          <span>Kenya</span>
        </div>
      </div>
    </footer>
  );
}

