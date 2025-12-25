import { Link } from "react-router-dom";
import { ChevronRight, Clock, ThumbsUp, ThumbsDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import CodeBlock from "@/components/docs/CodeBlock";
import StructuredData from "@/components/seo/StructuredData";

const tocItems = [
  { id: "prerequisites", title: "Prerequisites", level: 2 },
  { id: "create-account", title: "Create Your Account", level: 2 },
  { id: "first-image", title: "Generate Your First Image", level: 2 },
  { id: "writing-prompts", title: "Writing Effective Prompts", level: 3 },
  { id: "generation-settings", title: "Understanding Generation Settings", level: 3 },
  { id: "next-steps", title: "Next Steps", level: 2 },
];

const QuickStartPage = () => {
  return (
    <DocsLayout>
      <StructuredData
        type="TechArticle"
        title="Quick Start Guide - PixCraft AI"
        description="Get up and running with PixCraft AI in just 5 minutes. Learn how to create stunning AI-generated images from scratch."
        url="/docs"
      />
      <div className="flex">
        <article className="flex-1 min-w-0 px-6 py-8 max-w-4xl mx-auto xl:mx-0 xl:max-w-none xl:pr-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Quick Start Guide</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4">Quick Start Guide</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Get up and running with PixCraft AI in just 5 minutes. Learn how to create stunning AI-generated images from scratch.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                5 min read
              </span>
              <span>Last updated: December 2025</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none">
            <section id="prerequisites" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Prerequisites</h2>
              <p className="text-muted-foreground mb-4">
                Before you begin, make sure you have the following:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>A modern web browser (Chrome, Firefox, Safari, or Edge)</li>
                <li>A valid email address for account creation</li>
                <li>A creative idea you want to visualize!</li>
              </ul>
              
              <Callout type="tip" title="Pro Tip">
                <p>For the best experience, we recommend using Chrome or Firefox with a stable internet connection.</p>
              </Callout>
            </section>

            <section id="create-account" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Create Your Account</h2>
              <p className="text-muted-foreground mb-4">
                Getting started with PixCraft AI is simple:
              </p>
              <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
                <li>
                  Visit <a href="https://pixcraftai.com" className="text-primary hover:underline">pixcraftai.com</a> and click the "Get Started" button
                </li>
                <li>Sign up using your email address or continue with Google</li>
                <li>Verify your email address (check your spam folder if needed)</li>
                <li>Complete your profile setup and you're ready to go!</li>
              </ol>

              <Callout type="info">
                <p>New users get 50 free credits to start generating images. No credit card required!</p>
              </Callout>
            </section>

            <section id="first-image" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Generate Your First Image</h2>
              <p className="text-muted-foreground mb-4">
                Now for the exciting part! Let's create your first AI-generated image:
              </p>
              
              <div id="writing-prompts" className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-3">Writing Effective Prompts</h3>
                <p className="text-muted-foreground mb-4">
                  A good prompt is key to getting great results. Here's an example:
                </p>
                
                <CodeBlock
                  code={`A majestic golden retriever sitting in a sunlit meadow, 
surrounded by wildflowers, soft bokeh background, 
professional pet photography, warm golden hour lighting`}
                  language="text"
                  filename="example-prompt.txt"
                />

                <p className="text-muted-foreground mt-4">
                  Notice how we include:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                  <li><strong className="text-foreground">Subject</strong>: What you want to see (golden retriever)</li>
                  <li><strong className="text-foreground">Setting</strong>: Where it takes place (sunlit meadow)</li>
                  <li><strong className="text-foreground">Details</strong>: Specific elements (wildflowers, bokeh)</li>
                  <li><strong className="text-foreground">Style</strong>: Visual style (professional photography)</li>
                  <li><strong className="text-foreground">Lighting</strong>: Atmosphere (golden hour)</li>
                </ul>
              </div>

              <div id="generation-settings" className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-3">Understanding Generation Settings</h3>
                <p className="text-muted-foreground mb-4">
                  Fine-tune your output with these key settings:
                </p>

                <div className="grid gap-4">
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <h4 className="font-semibold text-foreground mb-2">Aspect Ratio</h4>
                    <p className="text-sm text-muted-foreground">
                      Choose from 1:1 (square), 16:9 (widescreen), 9:16 (portrait), and more.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <h4 className="font-semibold text-foreground mb-2">Model</h4>
                    <p className="text-sm text-muted-foreground">
                      Select from Realistic, Anime, 3D, or Artistic styles.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-border bg-card">
                    <h4 className="font-semibold text-foreground mb-2">Magic Prompt</h4>
                    <p className="text-sm text-muted-foreground">
                      Enable this to let AI enhance your prompt automatically.
                    </p>
                  </div>
                </div>

                <Callout type="warning" title="Important">
                  <p>Some advanced settings like seed control and negative prompts are available on Pro plans only.</p>
                </Callout>
              </div>
            </section>

            <section id="next-steps" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Next Steps</h2>
              <p className="text-muted-foreground mb-4">
                Congratulations on generating your first image! Here's what to explore next:
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <Link
                  to="/docs/effective-prompts"
                  className="p-4 rounded-lg border border-border bg-card hover-glow transition-all group"
                >
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary">
                    Prompt Engineering →
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Master the art of writing perfect prompts
                  </p>
                </Link>
                <Link
                  to="/docs/models"
                  className="p-4 rounded-lg border border-border bg-card hover-glow transition-all group"
                >
                  <h4 className="font-semibold text-foreground mb-1 group-hover:text-primary">
                    Explore Models →
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    Discover different AI models and styles
                  </p>
                </Link>
              </div>
            </section>
          </div>

          {/* Feedback */}
          <div className="flex items-center gap-4 py-6 border-t border-border">
            <span className="text-sm text-muted-foreground">Was this helpful?</span>
            <Button variant="outline" size="sm" className="gap-2">
              <ThumbsUp className="h-4 w-4" /> Yes
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <ThumbsDown className="h-4 w-4" /> No
            </Button>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center py-8 border-t border-border">
            <Link
              to="/"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="text-xs text-muted-foreground">Previous</p>
                <p className="font-medium">Welcome</p>
              </div>
            </Link>
            <Link
              to="/docs/faq"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
            >
              <div>
                <p className="text-xs text-muted-foreground">Next</p>
                <p className="font-medium">FAQ</p>
              </div>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default QuickStartPage;
