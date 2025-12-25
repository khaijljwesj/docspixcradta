import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, X, Moon, Sun, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import SearchDialog from "@/components/docs/SearchDialog";

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Header = ({ sidebarOpen, setSidebarOpen }: HeaderProps) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };

  // Initialize dark mode
  useState(() => {
    document.documentElement.classList.add("dark");
  });

  return (
    <>
      <header className="sticky top-0 z-50 bg-[hsl(0_0%_12%)] border-b border-border/50">
        <div className="flex items-center justify-between h-14 px-4 lg:px-6">
          {/* Left: Logo and Mobile Menu */}
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl hidden sm:block">
                <span className="gradient-text">PixCraft</span>
                <span className="text-foreground"> AI</span>
              </span>
            </Link>

            {/* Center: Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center gap-6 ml-4">
              <Link to="/" className="text-foreground font-medium text-sm hover:text-primary transition-colors">Home</Link>
              <Link to="/docs" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Docs</Link>
              <Link to="/api" className="text-muted-foreground text-sm hover:text-foreground transition-colors">API</Link>
              <Link to="/pricing" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Pricing</Link>
              <Link to="/blog" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Blog</Link>
              <Link to="/community" className="text-muted-foreground text-sm hover:text-foreground transition-colors">Community</Link>
            </nav>
          </div>

          {/* Right: Search, Theme, CTA */}
          <div className="flex items-center gap-3">
            {/* Search Button */}
            <Button
              variant="outline"
              className="hidden md:flex items-center gap-2 text-muted-foreground hover:text-foreground px-3 h-9 bg-muted/30 border-border"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-4 w-4" />
              <span className="text-sm">Search...</span>
              <kbd className="hidden lg:inline-flex h-5 items-center gap-1 rounded border border-border bg-muted px-1.5 font-mono text-xs text-muted-foreground">
                ⌘K
              </kbd>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setSearchOpen(true)}
            >
              <Search className="h-5 w-5" />
            </Button>

            {/* Theme Toggle */}
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="text-muted-foreground hover:text-foreground">
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>

            {/* Get Started CTA */}
            <Button className="hidden sm:flex bg-gradient-primary hover:opacity-90 text-primary-foreground font-medium h-9 px-4">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      <SearchDialog open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
};

export default Header;
