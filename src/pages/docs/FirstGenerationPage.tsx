import { Link } from "react-router-dom";
import { ChevronRight, Clock, Sparkles, Wand2, Download, Share2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import CodeBlock from "@/components/docs/CodeBlock";

const tocItems = [
  { id: "introduction", title: "Introduction", level: 2 },
  { id: "step-1-prompt", title: "Step 1: Write Your Prompt", level: 2 },
  { id: "step-2-settings", title: "Step 2: Choose Settings", level: 2 },
  { id: "step-3-generate", title: "Step 3: Generate Image", level: 2 },
  { id: "step-4-download", title: "Step 4: Download & Share", level: 2 },
  { id: "prompt-tips", title: "Prompt Writing Tips", level: 2 },
  { id: "example-prompts", title: "Example Prompts", level: 2 },
];

const FirstGenerationPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta Content */}
      <title>First Image Generation Tutorial - PixCraft AI | Create AI Art</title>
      <meta name="description" content="Step-by-step guide to generate your first AI image with PixCraft AI. Learn how to write effective prompts, choose settings, and create stunning AI art in minutes." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/installation" className="hover:text-foreground transition-colors">Getting Started</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">First Image Generation</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Generate Your First AI Image
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Create your first stunning AI-generated image with PixCraft AI. This beginner-friendly tutorial walks you through every step, from writing your first prompt to downloading your masterpiece.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                5 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* Introduction */}
            <section id="introduction" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Introduction</h2>
              <p className="text-foreground/80 mb-4">
                Welcome to your first AI image generation experience! <strong>PixCraft AI</strong> makes it incredibly easy to transform your ideas into beautiful visuals. Whether you want to create digital art, illustrations, concept designs, or unique graphics, you'll learn everything you need in this guide.
              </p>
              <p className="text-foreground/80 mb-4">
                By the end of this tutorial, you'll have successfully generated your first AI image and understand the fundamentals of prompt writing for AI art generation.
              </p>

              <Callout type="info">
                <strong>What You'll Need:</strong> A free PixCraft AI account and an internet connection. No artistic skills required!
              </Callout>
            </section>

            {/* Step 1: Write Your Prompt */}
            <section id="step-1-prompt" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Step 1: Write Your Prompt</h2>
              <p className="text-foreground/80 mb-4">
                A <strong>prompt</strong> is the text description you give to the AI to generate an image. The more descriptive and specific your prompt, the better your results will be.
              </p>

              <div className="flex gap-4 items-start mb-6">
                <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0">
                  <Wand2 className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">How to Write a Good Prompt</h3>
                  <ul className="space-y-2 text-foreground/80">
                    <li>• <strong>Be specific:</strong> Instead of "a cat," try "a fluffy orange tabby cat sleeping on a cozy armchair"</li>
                    <li>• <strong>Include style:</strong> Add art styles like "digital art," "oil painting," "anime style," or "photorealistic"</li>
                    <li>• <strong>Describe details:</strong> Mention lighting, colors, mood, and atmosphere</li>
                    <li>• <strong>Add context:</strong> Specify the setting, time of day, or environment</li>
                  </ul>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-3">Example Prompt Structure:</h3>
                <CodeBlock 
                  language="text"
                  code={`[Subject] + [Style] + [Details] + [Mood/Atmosphere]

Example:
"A majestic dragon flying over snow-capped mountains, 
digital art, dramatic lighting, sunset colors, 
epic fantasy atmosphere, highly detailed"`}
                />
              </div>
            </section>

            {/* Step 2: Choose Settings */}
            <section id="step-2-settings" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Step 2: Choose Your Settings</h2>
              <p className="text-foreground/80 mb-4">
                Before generating, you can customize various settings to control how your image turns out:
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Aspect Ratio</h3>
                  <p className="text-sm text-foreground/70 mb-2">Choose the shape of your image:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• <strong>1:1 (Square)</strong> - Perfect for social media profiles, icons</li>
                    <li>• <strong>16:9 (Landscape)</strong> - Great for desktop wallpapers, YouTube thumbnails</li>
                    <li>• <strong>9:16 (Portrait)</strong> - Ideal for phone wallpapers, Instagram stories</li>
                    <li>• <strong>4:3 (Standard)</strong> - Classic photography format</li>
                  </ul>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">AI Model</h3>
                  <p className="text-sm text-foreground/70">Different models excel at different styles. PixCraft AI offers multiple models optimized for various use cases like photorealism, anime, illustrations, and more.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Number of Images</h3>
                  <p className="text-sm text-foreground/70">Generate multiple variations at once (1-4 images) to find the perfect result.</p>
                </div>
              </div>

              <div className="mt-6">
                <Callout type="tip">
                  <strong>Pro Tip:</strong> For your first image, start with the default settings. You can experiment with advanced options once you're comfortable with the basics.
                </Callout>
              </div>
            </section>

            {/* Step 3: Generate */}
            <section id="step-3-generate" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Step 3: Generate Your Image</h2>
              <p className="text-foreground/80 mb-4">
                Once you've written your prompt and selected your settings, it's time to create!
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Click the Generate Button</h3>
                    <p className="text-foreground/70">Look for the prominent "Generate" or "Create" button on the interface.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Wait for Processing</h3>
                    <p className="text-foreground/70">The AI will process your prompt. This typically takes 10-30 seconds depending on complexity.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Review Your Results</h3>
                    <p className="text-foreground/70">Your generated image(s) will appear on screen. You can regenerate or refine if needed.</p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border mt-6">
                <div className="flex items-center gap-3 mb-3">
                  <Sparkles className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-semibold text-foreground">Generation Progress</h3>
                </div>
                <p className="text-sm text-foreground/70">A progress indicator will show you the generation status. Don't refresh the page during this process!</p>
              </div>
            </section>

            {/* Step 4: Download & Share */}
            <section id="step-4-download" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Step 4: Download & Share</h2>
              <p className="text-foreground/80 mb-4">
                Happy with your creation? Here's how to save and share it:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Download className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Download</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Click the download button to save the image to your device. Available in high-resolution PNG format.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Share2 className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Share</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Share directly to social media or copy the image link to share with friends.</p>
                </div>
              </div>
            </section>

            {/* Prompt Tips */}
            <section id="prompt-tips" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Prompt Writing Tips for Better Results</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Do This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Be specific and descriptive</li>
                    <li>• Include art style references</li>
                    <li>• Mention lighting and colors</li>
                    <li>• Add quality keywords like "highly detailed," "4K," "masterpiece"</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">❌ Avoid This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Vague one-word prompts</li>
                    <li>• Contradictory descriptions</li>
                    <li>• Overly long prompts (keep it focused)</li>
                    <li>• Prohibited content (check guidelines)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Example Prompts */}
            <section id="example-prompts" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Example Prompts to Try</h2>
              <p className="text-foreground/80 mb-4">
                Here are some ready-to-use prompts to get you started:
              </p>

              <div className="space-y-3">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-foreground/80 italic">"A serene Japanese garden with cherry blossoms, koi pond, wooden bridge, soft morning light, traditional painting style, peaceful atmosphere"</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-foreground/80 italic">"Futuristic cyberpunk city at night, neon lights, rain-soaked streets, flying cars, cinematic lighting, highly detailed, 4K quality"</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <p className="text-foreground/80 italic">"Cute baby owl wearing a tiny wizard hat, sitting on ancient books, magical library background, fantasy art style, warm candlelight"</p>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Start Creating Now <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-8 mt-8 border-t border-border">
            <Link to="/docs/installation" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Installation & Setup
            </Link>
            <Link to="/docs/account-settings" className="text-foreground/70 hover:text-foreground transition-colors">
              Account Settings →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default FirstGenerationPage;
