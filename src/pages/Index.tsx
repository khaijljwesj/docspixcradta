import { Link } from "react-router-dom";
import { Search, Rocket, BookOpen, Palette, Code, ArrowRight, Sparkles, Image, Wand2, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DocsLayout from "@/components/layout/DocsLayout";
import FeatureCard from "@/components/docs/FeatureCard";
import featureUnderwater from "@/assets/feature-underwater.jpg";
import featureCharacter from "@/assets/feature-character.jpg";

const quickLinks = [
  {
    title: "Quick Start",
    description: "Get up and running in 5 minutes",
    href: "/docs/quick-start",
    icon: <Rocket className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "Browse Guides",
    description: "Explore comprehensive tutorials",
    href: "/docs",
    icon: <BookOpen className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "Prompt Examples",
    description: "Learn from curated examples",
    href: "/docs/prompt-gallery",
    icon: <Palette className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "API Docs",
    description: "Integrate with your apps",
    href: "/docs/api-overview",
    icon: <Code className="h-5 w-5 text-primary-foreground" />,
  },
];

const features = [
  {
    title: "PixCraft 3.0",
    description: "Our latest model boasts the best-in-class photorealism, prompt fidelity, and crystal-clear typography.",
    href: "/docs/models",
    image: featureUnderwater,
  },
  {
    title: "Character Reference",
    description: "Our character consistency model that works with just one reference image. Works perfectly with Magic Fill and Remix.",
    href: "/docs/character-reference",
    image: featureCharacter,
  },
];

const popularTopics = [
  {
    title: "Text-to-Image Generation",
    description: "Create stunning images from text descriptions",
    href: "/docs/text-to-image",
    icon: <Image className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "Magic Prompt Feature",
    description: "Let AI enhance your prompts automatically",
    href: "/docs/magic-prompt",
    icon: <Wand2 className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "Canvas Editor",
    description: "Edit and refine your generated images",
    href: "/docs/canvas-editor",
    icon: <Palette className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "Image Upscaling",
    description: "Enhance resolution up to 4x",
    href: "/docs/upscaling",
    icon: <Sparkles className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "API Integration",
    description: "Build AI-powered applications",
    href: "/docs/api-overview",
    icon: <Code className="h-5 w-5 text-primary-foreground" />,
  },
  {
    title: "Community Sharing",
    description: "Share and discover creations",
    href: "/docs/community",
    icon: <Users className="h-5 w-5 text-primary-foreground" />,
  },
];

const Index = () => {
  return (
    <DocsLayout>
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Welcome to PixCraft AI</span>
          </h1>
          
          <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
            <span className="text-foreground font-medium">PixCraft AI</span> (
            <span className="italic text-muted-foreground">"pix-craft"</span>) is a free-to-use AI tool that turns your ideas into stunning images, in a matter of seconds. PixCraft excels at creating captivating designs, realistic images, innovative logos and posters. With unique capabilities like text rendering in images, we aim to inspire creativity and help every user bring their imagination to life.
          </p>

          <p className="text-base text-foreground font-medium mb-8">
            Have a question? Check if it's been covered in our{" "}
            <Link to="/docs/faq" className="text-primary hover:underline">
              Frequently Asked Questions
            </Link>
            .
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative mb-12 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search documentation..."
              className="pl-12 pr-24 h-14 text-base bg-card border-border focus:border-primary rounded-xl"
            />
            <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:inline-flex h-7 items-center gap-1 rounded-md border border-border bg-muted px-2 font-mono text-xs text-muted-foreground">
              ⌘K
            </kbd>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          {quickLinks.map((link) => (
            <Link
              key={link.title}
              to={link.href}
              className="group p-4 rounded-xl border border-border bg-card hover-glow transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center mb-3 group-hover:glow-effect transition-all">
                {link.icon}
              </div>
              <h3 className="font-semibold text-foreground mb-1">{link.title}</h3>
              <p className="text-sm text-muted-foreground">{link.description}</p>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <hr className="border-border mb-12" />

        {/* Why PixCraft */}
        <section className="mb-16 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <h2 className="text-3xl font-bold text-foreground mb-8">Why PixCraft?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                href={feature.href}
                image={feature.image}
              />
            ))}
          </div>
        </section>

        {/* Popular Topics */}
        <section className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <h2 className="text-3xl font-bold text-foreground mb-8">Popular Topics</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularTopics.map((topic) => (
              <Link
                key={topic.title}
                to={topic.href}
                className="group flex items-start gap-4 p-4 rounded-xl border border-border bg-card hover-glow transition-all"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center shrink-0 group-hover:glow-effect transition-all">
                  {topic.icon}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {topic.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{topic.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="mt-16 p-8 rounded-2xl bg-gradient-primary text-center animate-slide-up" style={{ animationDelay: "0.5s" }}>
          <h2 className="text-2xl font-bold text-primary-foreground mb-3">
            Ready to Create?
          </h2>
          <p className="text-primary-foreground/80 mb-6">
            Start generating stunning AI images in seconds.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-card text-foreground hover:bg-card/90 glow-effect"
          >
            <Link to="/docs/quick-start">
              Get Started <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </section>
      </div>
    </DocsLayout>
  );
};

export default Index;
