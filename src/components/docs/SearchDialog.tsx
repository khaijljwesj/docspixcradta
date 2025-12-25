import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, FileText, Hash, ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const searchResults = [
  { title: "Quick Start Guide", category: "Getting Started", href: "/docs/quick-start" },
  { title: "Text-to-Image Generation", category: "Core Features", href: "/docs/text-to-image" },
  { title: "Writing Effective Prompts", category: "Prompt Engineering", href: "/docs/effective-prompts" },
  { title: "API Authentication", category: "API Reference", href: "/docs/api-auth" },
  { title: "Image Upscaling", category: "Tools", href: "/docs/upscaling" },
  { title: "Pricing Plans", category: "Plans", href: "/docs/pricing" },
  { title: "Magic Prompt Feature", category: "Features", href: "/docs/magic-prompt" },
  { title: "Canvas Editor", category: "Tools", href: "/docs/canvas-editor" },
];

const SearchDialog = ({ open, onOpenChange }: SearchDialogProps) => {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const navigate = useNavigate();

  const filteredResults = query
    ? searchResults.filter(
        (result) =>
          result.title.toLowerCase().includes(query.toLowerCase()) ||
          result.category.toLowerCase().includes(query.toLowerCase())
      )
    : searchResults.slice(0, 5);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        onOpenChange(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onOpenChange]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filteredResults.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filteredResults.length) % filteredResults.length);
    } else if (e.key === "Enter" && filteredResults[selectedIndex]) {
      navigate(filteredResults[selectedIndex].href);
      onOpenChange(false);
      setQuery("");
    }
  };

  const handleSelect = (href: string) => {
    navigate(href);
    onOpenChange(false);
    setQuery("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="p-0 gap-0 max-w-2xl bg-card border-border overflow-hidden">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search documentation..."
            className="border-0 shadow-none focus-visible:ring-0 bg-transparent text-foreground placeholder:text-muted-foreground"
            autoFocus
          />
          <kbd className="hidden sm:inline-flex h-6 items-center gap-1 rounded border border-border bg-muted px-2 font-mono text-xs text-muted-foreground">
            ESC
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-96 overflow-y-auto p-2">
          {filteredResults.length > 0 ? (
            <ul className="space-y-1">
              {filteredResults.map((result, index) => (
                <li key={result.href}>
                  <button
                    onClick={() => handleSelect(result.href)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors",
                      index === selectedIndex
                        ? "bg-primary/10 text-foreground"
                        : "hover:bg-muted/50 text-muted-foreground"
                    )}
                  >
                    <FileText className="h-4 w-4 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{result.title}</p>
                      <p className="text-xs text-muted-foreground truncate">{result.category}</p>
                    </div>
                    <ArrowRight className={cn(
                      "h-4 w-4 shrink-0 transition-opacity",
                      index === selectedIndex ? "opacity-100" : "opacity-0"
                    )} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-8 text-center text-muted-foreground">
              <p>No results found for "{query}"</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 border-t border-border bg-muted/30">
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted">↑</kbd>
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted">↓</kbd>
              to navigate
            </span>
            <span className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-border bg-muted">↵</kbd>
              to select
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SearchDialog;
