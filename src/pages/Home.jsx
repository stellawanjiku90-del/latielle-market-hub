import { useState, useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { api } from "@/api/apiClient";
import { useAuth } from "@/lib/AuthContext";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import HeroSection from "../components/HeroSection";
import ListingCard from "../components/ListingCard";

export default function Home() {
  const { user, isLoadingAuth, authChecked, dashboardFor } = useAuth();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authChecked || isLoadingAuth || user) return;
    api.entities.BusinessListing.filter({ status: "approved" }, "-created_date", 6)
      .then(setFeatured)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [authChecked, isLoadingAuth, user]);

  if (!authChecked || isLoadingAuth) {
    return <div className="min-h-[40vh] flex items-center justify-center" aria-label="Loading"><div className="h-8 w-8 rounded-full border-2 border-border border-t-primary animate-spin" /></div>;
  }
  if (user) return <Navigate to={dashboardFor(user)} replace />;

  return (
    <div className="bg-background">
      <HeroSection />
      <section className="py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-foreground">Businesses for sale</h2>
              <p className="mt-1 text-muted-foreground">Recent listings from across Kenya.</p>
            </div>
            <Button variant="outline" asChild><Link to="/browse">Browse all <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" aria-label="Loading listings">
              {[1, 2, 3].map((i) => <div key={i} className="rounded-xl bg-muted animate-pulse h-64" />)}
            </div>
          ) : featured.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{featured.map((listing) => <ListingCard key={listing.id} listing={listing} />)}</div>
          ) : (
            <div className="rounded-xl border border-border bg-card px-5 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-muted-foreground">No businesses are listed yet. If you’re selling, you can add yours.</p>
              <Button asChild><Link to="/login?role=seller">List a business</Link></Button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

