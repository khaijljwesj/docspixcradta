import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Grid3X3, Zap, Settings, Download, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import featureImage from "@/assets/feature-batch-generation.jpg";

const tocItems = [
  { id: "what-is-batch", title: "What is Batch Generation?", level: 2 },
  { id: "benefits", title: "Benefits of Batch Processing", level: 2 },
  { id: "how-to-use", title: "How to Use Batch Generation", level: 2 },
  { id: "batch-modes", title: "Batch Generation Modes", level: 2 },
  { id: "optimization", title: "Optimization Tips", level: 2 },
  { id: "pricing", title: "Credits & Pricing", level: 2 },
];

const FeedbackButtons = () => {
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);

  return (
    <div className="flex items-center gap-4">
      <span className="text-foreground/70">Was this helpful?</span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFeedback('yes')}
        className={`transition-all duration-300 ${feedback === 'yes' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}
      >
        <ThumbsUp className={`h-4 w-4 mr-1 ${feedback === 'yes' ? 'text-cyan-400' : ''}`} />
        Yes
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFeedback('no')}
        className={`transition-all duration-300 ${feedback === 'no' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}
      >
        <ThumbsDown className={`h-4 w-4 mr-1 ${feedback === 'no' ? 'text-purple-400' : ''}`} />
        No
      </Button>
    </div>
  );
};

const BatchGenerationPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta */}
      <title>AI Batch Image Generation - PixCraft AI | Generate Multiple Images at Once</title>
      <meta name="description" content="Generate multiple AI images simultaneously with PixCraft AI Batch Generation. Create variations, test prompts, and scale your content creation at pixcraftai.com." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/text-to-image" className="hover:text-foreground transition-colors">Core Features</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Batch Generation</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Batch Image Generation: Scale Your AI Art
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Maximize your creative productivity with PixCraft AI's Batch Generation feature. Generate multiple images simultaneously, create variations from a single prompt, or process entire lists of prompts in one go - perfect for content creators, marketers, and design teams.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                5 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Feature Image */}
          <div className="mb-10 rounded-lg overflow-hidden border border-border">
            <img 
              src={featureImage} 
              alt="PixCraft AI Batch Generation showing multiple AI-generated images being created simultaneously" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* What is Batch Generation */}
            <section id="what-is-batch" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is Batch Generation?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>Batch Generation</strong> allows you to create multiple AI-generated images in a single operation. Instead of generating one image at a time, you can queue up multiple generations and let PixCraft AI process them all at once - saving time and streamlining your creative workflow.
              </p>
              <p className="text-foreground/80 mb-4">
                Available at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>, this powerful feature is essential for anyone who needs to produce multiple images efficiently, whether for A/B testing, content calendars, or building image libraries.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Grid3X3 className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Up to 100 Images</h3>
                  <p className="text-sm text-foreground/70">Generate up to 100 images per batch</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Zap className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Parallel Processing</h3>
                  <p className="text-sm text-foreground/70">Multiple images generated simultaneously</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Download className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Bulk Download</h3>
                  <p className="text-sm text-foreground/70">Download all images as ZIP file</p>
                </div>
              </div>
            </section>

            {/* Benefits */}
            <section id="benefits" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Benefits of Batch Processing</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">⏱️ Save Time</h3>
                  <p className="text-sm text-foreground/70">Generate hours of manual work in minutes. Queue your prompts and let the AI work while you focus on other tasks.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎯 Find the Perfect Image</h3>
                  <p className="text-sm text-foreground/70">Generate multiple variations to find exactly what you're looking for. More options mean better final results.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📊 A/B Test Concepts</h3>
                  <p className="text-sm text-foreground/70">Test different prompt approaches, styles, or concepts simultaneously to see what works best.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📚 Build Image Libraries</h3>
                  <p className="text-sm text-foreground/70">Quickly create extensive libraries of themed images for your projects, marketing campaigns, or stock collections.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">💰 Cost Efficiency</h3>
                  <p className="text-sm text-foreground/70">Batch processing is more credit-efficient than individual generations, especially for Pro users.</p>
                </div>
              </div>
            </section>

            {/* How to Use */}
            <section id="how-to-use" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Use Batch Generation</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Select Batch Mode</h3>
                    <p className="text-foreground/70">Click the "Batch" button or toggle next to the generate button to enable batch mode.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Choose Batch Type</h3>
                    <p className="text-foreground/70">Select either "Variations" (same prompt, multiple outputs) or "Multi-Prompt" (different prompts).</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Set Quantity or Add Prompts</h3>
                    <p className="text-foreground/70">For variations: set how many to generate (1-100). For multi-prompt: enter each prompt on a new line or upload a CSV.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Configure Settings</h3>
                    <p className="text-foreground/70">Set aspect ratio, model, and other parameters. These apply to all images in the batch.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">5</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Start Batch & Monitor</h3>
                    <p className="text-foreground/70">Click "Generate Batch" and watch the progress. You'll see a real-time preview as images complete.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">6</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Review & Download</h3>
                    <p className="text-foreground/70">Browse results in the gallery. Download individually or use "Download All" for a ZIP file.</p>
                  </div>
                </div>
              </div>

              <Callout type="info">
                <strong>Background Processing:</strong> Large batches continue processing even if you navigate away. Return to your gallery to see completed images.
              </Callout>
            </section>

            {/* Batch Modes */}
            <section id="batch-modes" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Batch Generation Modes</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-4">
                    <Settings className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Variation Mode</h3>
                  </div>
                  <p className="text-sm text-foreground/70 mb-4">Generate multiple unique images from a single prompt. Each output uses a different random seed.</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Same prompt, different results</li>
                    <li>• Automatic seed variation</li>
                    <li>• Perfect for finding the best version</li>
                    <li>• Generate 1-100 variations</li>
                  </ul>
                </div>
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-4">
                    <Grid3X3 className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Multi-Prompt Mode</h3>
                  </div>
                  <p className="text-sm text-foreground/70 mb-4">Process multiple different prompts in a single batch. Each prompt generates its own image.</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Different prompts, parallel processing</li>
                    <li>• Enter prompts line by line or upload CSV</li>
                    <li>• Great for content calendars</li>
                    <li>• Process up to 100 prompts</li>
                  </ul>
                </div>
              </div>

              <div className="bg-card p-4 rounded-lg border border-border mt-6">
                <h3 className="font-semibold text-foreground mb-2">📋 CSV Import Format</h3>
                <p className="text-sm text-foreground/70 mb-2">For multi-prompt mode, upload a CSV with prompts in the first column:</p>
                <div className="bg-muted p-3 rounded font-mono text-sm text-foreground/80">
                  prompt<br/>
                  "A sunset over mountains, digital art"<br/>
                  "Cyberpunk city at night, neon lights"<br/>
                  "Cute robot in a garden, 3D render"
                </div>
              </div>
            </section>

            {/* Optimization Tips */}
            <section id="optimization" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Optimization Tips</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎯 Start with Small Batches</h3>
                  <p className="text-sm text-foreground/70">Test with 4-10 images first to validate your prompt before running large batches.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">⚡ Optimize Prompts First</h3>
                  <p className="text-sm text-foreground/70">Perfect your prompt with single generations before scaling up with batch mode.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📐 Use Consistent Settings</h3>
                  <p className="text-sm text-foreground/70">Keep aspect ratio and model consistent within a batch for cohesive results.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🏷️ Organize with Tags</h3>
                  <p className="text-sm text-foreground/70">Add tags to batch outputs for easy filtering and organization in your gallery.</p>
                </div>
              </div>
            </section>

            {/* Pricing */}
            <section id="pricing" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Credits & Pricing</h2>
              
              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Batch Credit Usage</h3>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Free Users:</span>
                    <span>1 credit per image in batch (same as single generation)</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Pro Users:</span>
                    <span>10% discount on batches of 10+ images</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[120px]">Team Plans:</span>
                    <span>20% discount on all batch generations</span>
                  </li>
                </ul>
              </div>

              <Callout type="tip">
                <strong>Pro Tip:</strong> Pro and Team subscribers get priority queue for batch processing, meaning faster completion times during peak hours.
              </Callout>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Batch Generation <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          {/* Feedback */}
          <section className="py-8 border-t border-border">
            <FeedbackButtons />
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/background-removal" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Background Removal
            </Link>
            <Link to="/docs/aspect-ratios" className="text-foreground/70 hover:text-foreground transition-colors">
              Aspect Ratios →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default BatchGenerationPage;
