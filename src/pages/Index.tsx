import { Link } from "react-router-dom";
import { Search, Rocket, BookOpen, Palette, Code } from "lucide-react";
import { Input } from "@/components/ui/input";
import DocsLayout from "@/components/layout/DocsLayout";

const quickLinks = [
  {
    title: "Quick Start",
    description: "Get up and running in 5 minutes",
    href: "/docs/quick-start",
    icon: <Rocket className="h-6 w-6" />,
  },
  {
    title: "Browse Guides",
    description: "Explore comprehensive tutorials",
    href: "/docs",
    icon: <BookOpen className="h-6 w-6" />,
  },
  {
    title: "Prompt Examples",
    description: "Learn from curated examples",
    href: "/docs/prompt-gallery",
    icon: <Palette className="h-6 w-6" />,
  },
  {
    title: "API Docs",
    description: "Integrate with your apps",
    href: "/docs/api-overview",
    icon: <Code className="h-6 w-6" />,
  },
];

const Index = () => {
  return (
    <DocsLayout>
      <div className="max-w-4xl px-8 py-10">
        {/* Hero Section */}
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Welcome to PixCraft AI</span>
          </h1>
          
          <p className="text-base text-muted-foreground mb-4 leading-relaxed">
            <span className="text-foreground font-medium">PixCraft AI</span> (
            <span className="italic text-primary">"pix-craft"</span>) is a free-to-use AI tool that turns your ideas into stunning images, in a matter of seconds. PixCraft excels at creating captivating designs, realistic images, innovative logos and posters. With unique capabilities like text rendering in images, we aim to inspire creativity and help every user bring their imagination to life.
          </p>

          <p className="text-base text-foreground mb-10">
            Have a question? Check if it's been covered in our{" "}
            <Link to="/docs/faq" className="text-primary hover:underline font-medium">
              Frequently Asked Questions
            </Link>
            .
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="relative max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search documentation..."
              className="pl-12 pr-16 h-12 text-base bg-card border-border focus:border-primary rounded-lg"
            />
            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:inline-flex h-7 items-center gap-1 rounded-md border border-border bg-muted px-2 font-mono text-xs text-muted-foreground">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          {quickLinks.map((link) => (
            <Link
              key={link.title}
              to={link.href}
              className="group p-5 rounded-xl border border-border bg-card hover:bg-card/80 transition-all duration-200 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 text-primary-foreground">
                {link.icon}
              </div>
              <h3 className="font-semibold text-foreground mb-1">{link.title}</h3>
              <p className="text-sm text-muted-foreground">{link.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </DocsLayout>
  );
};

export default Index;
