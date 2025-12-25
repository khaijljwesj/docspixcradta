import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, AlertTriangle, Bell, Code, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import DocsLayout from "@/components/layout/DocsLayout";
import Callout from "@/components/docs/Callout";

const APIOverviewPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>API Overview - PixCraft AI API Status | PixCraft AI</title>
        <meta name="description" content="PixCraft AI API service information. Currently, PixCraft AI does not provide public API access. Learn about our web-based platform and future API plans." />
        <meta name="keywords" content="PixCraft AI API, API status, API availability, image generation API, PixCraft developer" />
        <link rel="canonical" href="https://pixcraftai.com/docs/api-overview" />
        <meta property="og:title" content="API Overview - PixCraft AI API Status" />
        <meta property="og:description" content="Information about PixCraft AI API availability and current platform features." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">API Overview</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Code className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">API Reference</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            API Overview
          </h1>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              2 min read
            </span>
            <span>Last updated: December 2025</span>
          </div>
        </header>

        {/* Main Notice */}
        <Card className="border-2 border-amber-500/30 bg-amber-500/5 mb-12">
          <CardContent className="p-8 text-center">
            <div className="p-4 bg-amber-500/10 rounded-full inline-block mb-6">
              <AlertTriangle className="h-10 w-10 text-amber-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              API Service Currently Unavailable
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              PixCraft AI does not currently provide a public API service. All image generation 
              features are available exclusively through our web-based platform.
            </p>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Current Status</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            At this time, PixCraft AI focuses on providing the best possible experience through our 
            web application. We do not offer API access for programmatic image generation, and there 
            are no developer endpoints available.
          </p>

          <Callout type="info" title="Web Platform Available">
            <p>
              All PixCraft AI features—including text-to-image generation, image-to-image transformation, 
              background removal, style transfer, and more—are fully accessible through our web platform 
              at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">pixcraftai.com</a>.
            </p>
          </Callout>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Why No API?</h2>
          <div className="space-y-4">
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-2">Focus on User Experience</h3>
              <p className="text-muted-foreground text-sm">
                We're currently prioritizing our web platform to ensure the best possible user experience, 
                with features like the Canvas Editor, Magic Prompt, and intuitive generation settings.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-2">Quality Control</h3>
              <p className="text-muted-foreground text-sm">
                By focusing on our web platform, we can maintain strict quality control and ensure 
                all users get consistent, high-quality results.
              </p>
            </div>
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-2">Resource Optimization</h3>
              <p className="text-muted-foreground text-sm">
                Our current infrastructure is optimized for the web experience, allowing us to offer 
                competitive pricing and fast generation times.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Future API Plans</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Bell className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Stay Updated</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  We're evaluating the possibility of offering API access in the future. If you're 
                  interested in API access for your applications, we encourage you to:
                </p>
                <ul className="space-y-2 text-muted-foreground text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Follow our official announcements for updates
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Join our community for early access information
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full"></span>
                    Contact us with your use case to help shape future development
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">What You Can Do Now</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Use the Web Platform</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Access all PixCraft AI features through our easy-to-use web interface with no 
                  coding required.
                </p>
                <Button asChild variant="outline" size="sm">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Visit PixCraft AI
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Explore Our Plans</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Choose from Free, Basic, Premium, or Pro plans to get the credits and features 
                  you need.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/docs/free-plan">
                    View Pricing
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Learn the Platform</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Check out our comprehensive documentation to master all PixCraft AI features.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/docs/quick-start">
                    Quick Start Guide
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Contact Us</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Have questions or specific API requirements? Reach out to discuss your needs.
                </p>
                <Button asChild variant="outline" size="sm">
                  <Link to="/docs/contact">
                    Contact Support
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Create?</h2>
          <p className="text-muted-foreground mb-6">
            While API access isn't available, you can start creating amazing AI images right now on our platform.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              Start Creating
            </a>
          </Button>
        </aside>

        {/* Navigation */}
        <div className="flex justify-between items-center py-8 border-t border-border">
          <Link
            to="/docs/pro-plan"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <div>
              <p className="text-xs text-muted-foreground">Previous</p>
              <p className="font-medium">Pro Plan</p>
            </div>
          </Link>
          <Link
            to="/docs/contact"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
          >
            <div>
              <p className="text-xs text-muted-foreground">Next</p>
              <p className="font-medium">Contact Us</p>
            </div>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </article>
    </DocsLayout>
  );
};

export default APIOverviewPage;
