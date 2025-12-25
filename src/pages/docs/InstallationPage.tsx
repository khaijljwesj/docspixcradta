import { Link } from "react-router-dom";
import { ChevronRight, Clock, Monitor, Globe, CheckCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "what-is-pixcraft", title: "What is PixCraft AI?", level: 2 },
  { id: "system-requirements", title: "System Requirements", level: 2 },
  { id: "access-pixcraft", title: "How to Access PixCraft AI", level: 2 },
  { id: "create-account", title: "Create Your Account", level: 2 },
  { id: "browser-setup", title: "Browser Setup Tips", level: 2 },
  { id: "next-steps", title: "Next Steps", level: 2 },
];

const InstallationPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta Content */}
      <title>Installation & Setup Guide - PixCraft AI | Free AI Image Generator</title>
      <meta name="description" content="Learn how to set up and start using PixCraft AI, the free AI image generator. Step-by-step installation guide for beginners. No download required - works in your browser." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/installation" className="hover:text-foreground transition-colors">Getting Started</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Installation & Setup</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Installation & Setup Guide
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Get started with PixCraft AI in minutes. No downloads, no installations - just pure AI-powered image creation directly in your browser.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                3 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* What is PixCraft AI */}
            <section id="what-is-pixcraft" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is PixCraft AI?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>PixCraft AI</strong> is a powerful free AI image generator that transforms your text descriptions into stunning, high-quality images. Whether you're a digital artist, content creator, marketer, or hobbyist, PixCraft AI makes professional image creation accessible to everyone.
              </p>
              <p className="text-foreground/80 mb-4">
                Unlike traditional design software, PixCraft AI requires no technical skills or artistic background. Simply describe what you want to see, and our advanced AI models will generate beautiful images in seconds.
              </p>
              
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Globe className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">100% Browser-Based</h3>
                  <p className="text-sm text-foreground/70">No downloads or installations needed. Works on any device with a browser.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <CheckCircle className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Free to Start</h3>
                  <p className="text-sm text-foreground/70">Create AI images for free. No credit card required to begin.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Monitor className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Cross-Platform</h3>
                  <p className="text-sm text-foreground/70">Use on Windows, Mac, Linux, iOS, or Android devices.</p>
                </div>
              </div>
            </section>

            {/* System Requirements */}
            <section id="system-requirements" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">System Requirements</h2>
              <p className="text-foreground/80 mb-4">
                PixCraft AI is designed to work on virtually any device. Here are the minimum requirements for the best experience:
              </p>
              
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Minimum Requirements</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Browser:</strong> Chrome 90+, Firefox 88+, Safari 14+, Edge 90+, or any modern browser</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Internet:</strong> Stable internet connection (minimum 5 Mbps recommended)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span><strong>Screen:</strong> Any screen resolution (responsive design adapts automatically)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span><strong>JavaScript:</strong> Must be enabled in your browser settings</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6">
                <Callout type="info">
                  <strong>Mobile Users:</strong> PixCraft AI works great on smartphones and tablets! For the best mobile experience, we recommend using the latest version of Chrome or Safari.
                </Callout>
              </div>
            </section>

            {/* How to Access */}
            <section id="access-pixcraft" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Access PixCraft AI</h2>
              <p className="text-foreground/80 mb-4">
                Getting started with PixCraft AI is incredibly simple. Follow these steps:
              </p>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Open Your Browser</h3>
                    <p className="text-foreground/70">Launch your preferred web browser (Chrome, Firefox, Safari, or Edge).</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Visit PixCraft AI</h3>
                    <p className="text-foreground/70">Go to <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a> in your browser's address bar.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Start Creating</h3>
                    <p className="text-foreground/70">You're ready! Sign up for a free account or start exploring right away.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Create Account */}
            <section id="create-account" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Create Your Free Account</h2>
              <p className="text-foreground/80 mb-4">
                While you can explore PixCraft AI without an account, creating a free account unlocks additional features:
              </p>
              
              <ul className="space-y-2 text-foreground/80 mb-6">
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  Save your generated images to your personal gallery
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  Access your creation history from any device
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  Receive free daily credits for image generation
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-cyan-400" />
                  Join the PixCraft AI community and share your work
                </li>
              </ul>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-3">Quick Sign-Up Steps:</h3>
                <ol className="list-decimal list-inside space-y-2 text-foreground/80">
                  <li>Click the "Get Started" button on the homepage</li>
                  <li>Enter your email address</li>
                  <li>Create a secure password</li>
                  <li>Verify your email (check your inbox)</li>
                  <li>Start generating amazing AI images!</li>
                </ol>
              </div>
            </section>

            {/* Browser Setup */}
            <section id="browser-setup" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Browser Setup Tips</h2>
              <p className="text-foreground/80 mb-4">
                For the optimal PixCraft AI experience, consider these browser tips:
              </p>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Enable JavaScript</h3>
                  <p className="text-sm text-foreground/70">PixCraft AI requires JavaScript to function. Most browsers have this enabled by default.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Allow Cookies</h3>
                  <p className="text-sm text-foreground/70">Enable cookies to stay logged in and save your preferences.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Disable Ad Blockers (Optional)</h3>
                  <p className="text-sm text-foreground/70">Some ad blockers may interfere with image loading. Whitelist pixcraftai.com for best results.</p>
                </div>
              </div>
            </section>

            {/* Next Steps */}
            <section id="next-steps" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Next Steps</h2>
              <p className="text-foreground/80 mb-6">
                Congratulations! You're all set up and ready to create stunning AI images. Here's what to do next:
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <Link to="/docs/first-generation" className="block bg-card p-4 rounded-lg border border-border hover:border-foreground/30 transition-colors">
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    Generate Your First Image <ArrowRight className="h-4 w-4" />
                  </h3>
                  <p className="text-sm text-foreground/70">Learn how to create your first AI-generated image step by step.</p>
                </Link>
                <Link to="/docs/account-settings" className="block bg-card p-4 rounded-lg border border-border hover:border-foreground/30 transition-colors">
                  <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                    Configure Account Settings <ArrowRight className="h-4 w-4" />
                  </h3>
                  <p className="text-sm text-foreground/70">Customize your profile and preferences for a personalized experience.</p>
                </Link>
              </div>
            </section>

          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-8 mt-8 border-t border-border">
            <Link to="/docs/quick-start" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Quick Start Guide
            </Link>
            <Link to="/docs/first-generation" className="text-foreground/70 hover:text-foreground transition-colors">
              First Image Generation →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default InstallationPage;
