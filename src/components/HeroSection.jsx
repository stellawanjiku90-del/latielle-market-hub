import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/browse?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        <div className="max-w-4xl mx-auto">
          <div>
            <h1 className="max-w-3xl font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.05]">
              Businesses for sale in Kenya
            </h1>

            <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground leading-7">
              Browse what’s available or list a business of your own.
            </p>

            <form onSubmit={handleSearch} className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" aria-hidden="true" />
                <Input
                  aria-label="Search businesses"
                  placeholder="Search by name, type or county"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  className="pl-12 h-14 text-base bg-card border-input shadow-sm rounded-xl"
                />
              </div>
              <Button type="submit" className="h-14 px-8 text-base rounded-xl shadow-sm">
                Search
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            <div className="mt-3 flex flex-col sm:flex-row gap-3 max-w-2xl">
              <Button type="button" variant="outline" className="h-12 rounded-xl px-5" onClick={() => navigate("/browse")}>
                Browse all businesses
              </Button>
              <Button type="button" variant="ghost" className="h-12 rounded-xl px-5 text-primary" asChild>
                <Link to="/login?role=seller">I want to sell a business <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

