import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Dice5, Lock, RefreshCw, Copy, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "what-is-seed", title: "What is a Seed?", level: 2 },
  { id: "how-seeds-work", title: "How Seeds Work", level: 2 },
  { id: "using-seeds", title: "Using Seeds in PixCraft AI", level: 2 },
  { id: "seed-strategies", title: "Seed Strategies", level: 2 },
  { id: "finding-seeds", title: "Finding Your Perfect Seed", level: 2 },
  { id: "advanced-tips", title: "Advanced Seed Tips", level: 2 },
];

const FeedbackButtons = () => {
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  return (
    <div className="flex items-center gap-4">
      <span className="text-foreground/70">Was this helpful?</span>
      <Button variant="outline" size="sm" onClick={() => setFeedback('yes')}
        className={`transition-all duration-300 ${feedback === 'yes' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}>
        <ThumbsUp className={`h-4 w-4 mr-1 ${feedback === 'yes' ? 'text-cyan-400' : ''}`} /> Yes
      </Button>
      <Button variant="outline" size="sm" onClick={() => setFeedback('no')}
        className={`transition-all duration-300 ${feedback === 'no' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}>
        <ThumbsDown className={`h-4 w-4 mr-1 ${feedback === 'no' ? 'text-purple-400' : ''}`} /> No
      </Button>
    </div>
  );
};

const SeedControlPage = () => {
  return (
    <DocsLayout>
      <title>Seed Control Guide - PixCraft AI | Reproducible AI Image Generation</title>
      <meta name="description" content="Master seed control for reproducible AI image generation. Learn how seeds work, when to use fixed seeds, and techniques for consistent AI art results at pixcraftai.com." />
      <meta name="keywords" content="AI image seed, stable diffusion seed, reproducible AI art, fixed seed generation, random seed, PixCraft seed control" />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/aspect-ratios" className="hover:text-foreground transition-colors">Generation Settings</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Seed Control</span>
          </nav>

          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Seed Control: Reproducible AI Image Generation
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Learn how to use seeds to recreate, iterate, and refine your AI-generated images. Seed control is essential for professional workflows, allowing you to reproduce results and make incremental improvements to your artwork at PixCraft AI.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 5 min read</span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          <div className="prose prose-invert max-w-none">
            
            <section id="what-is-seed" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is a Seed in AI Image Generation?</h2>
              <p className="text-foreground/80 mb-4">
                A <strong>seed</strong> is a number that initializes the random noise pattern used as the starting point for image generation. Think of it as a unique fingerprint for your image - the same seed with the same settings will always produce the same (or very similar) result.
              </p>
              <p className="text-foreground/80 mb-4">
                At <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>, every generated image has an associated seed. Understanding seeds gives you powerful control over reproducibility and iteration.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Dice5 className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Random Seed</h3>
                  <p className="text-sm text-foreground/70">Default: generates unique images each time</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Lock className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Fixed Seed</h3>
                  <p className="text-sm text-foreground/70">Locks the seed for reproducible results</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <RefreshCw className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Seed Iteration</h3>
                  <p className="text-sm text-foreground/70">Tweak prompts while keeping composition</p>
                </div>
              </div>
            </section>

            <section id="how-seeds-work" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How Seeds Work</h2>
              <p className="text-foreground/80 mb-4">
                AI image generation starts with a canvas of random noise. The seed determines the exact pattern of this initial noise. The AI then progressively transforms this noise into your final image based on your prompt.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h3 className="font-semibold text-foreground mb-4">Seed Behavior</h3>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[180px]">Same Seed + Same Prompt:</span>
                    <span>Produces identical or near-identical images</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[180px]">Same Seed + Different Prompt:</span>
                    <span>Similar composition, different content</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[180px]">Different Seed + Same Prompt:</span>
                    <span>Same subject, different arrangement/variation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[180px]">Random Seed (-1):</span>
                    <span>Completely new starting point each generation</span>
                  </li>
                </ul>
              </div>

              <Callout type="info">
                <strong>Note:</strong> Changing other settings (model, sampler, steps, CFG) with the same seed will produce different results. Seeds only guarantee reproducibility when ALL settings remain the same.
              </Callout>
            </section>

            <section id="using-seeds" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Using Seeds in PixCraft AI</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Find the Seed Setting</h3>
                    <p className="text-foreground/70">Look for the "Seed" field in the advanced settings panel. Default is -1 (random).</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">View Image Seed</h3>
                    <p className="text-foreground/70">Click on any generated image to see its seed in the image details panel.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Copy and Reuse</h3>
                    <p className="text-foreground/70">Copy the seed and paste it into the seed field for your next generation.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Lock for Iteration</h3>
                    <p className="text-foreground/70">Use the lock icon to keep the seed fixed while you modify prompts or settings.</p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-4 rounded-lg border border-border mt-6">
                <div className="flex items-center gap-2 mb-2">
                  <Copy className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-semibold text-foreground">Quick Copy</h3>
                </div>
                <p className="text-sm text-foreground/70">Click the copy button next to any image's seed to quickly copy it to your clipboard for reuse.</p>
              </div>
            </section>

            <section id="seed-strategies" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Seed Strategies</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎲 Exploration Mode (Random Seeds)</h3>
                  <p className="text-sm text-foreground/70 mb-2">Use random seeds when:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• You're exploring ideas and want variety</li>
                    <li>• Testing new prompts to see different interpretations</li>
                    <li>• Building a library of diverse images</li>
                    <li>• You haven't found a composition you like yet</li>
                  </ul>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🔒 Refinement Mode (Fixed Seeds)</h3>
                  <p className="text-sm text-foreground/70 mb-2">Use fixed seeds when:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• You found a composition you love and want to refine it</li>
                    <li>• Testing different prompts with same base</li>
                    <li>• Creating variations of a successful image</li>
                    <li>• Comparing different settings on the same composition</li>
                  </ul>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🔄 Nearby Seed Exploration</h3>
                  <p className="text-sm text-foreground/70 mb-2">Try seeds close to your favorite:</p>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• If seed 12345 works, try 12346, 12347, etc.</li>
                    <li>• Nearby seeds often produce similar but slightly varied results</li>
                    <li>• Great for finding slight improvements to a good image</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="finding-seeds" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Finding Your Perfect Seed</h2>
              <p className="text-foreground/80 mb-4">
                Here's a professional workflow for finding and using seeds effectively:
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Seed Discovery Workflow</h3>
                <ol className="space-y-3 text-foreground/70">
                  <li><strong className="text-foreground">1. Generate Multiple:</strong> Create 4-8 images with random seeds using your base prompt.</li>
                  <li><strong className="text-foreground">2. Identify Winners:</strong> Pick 1-2 images with compositions you like.</li>
                  <li><strong className="text-foreground">3. Copy Seeds:</strong> Note down the seeds of your favorite images.</li>
                  <li><strong className="text-foreground">4. Lock and Refine:</strong> Use that seed and adjust your prompt for improvements.</li>
                  <li><strong className="text-foreground">5. Save Settings:</strong> Document your winning seed + prompt + settings combination.</li>
                </ol>
              </div>

              <Callout type="tip">
                <strong>Pro Tip:</strong> Keep a document of your favorite seeds with their prompts and settings. This builds your personal library of reliable starting points.
              </Callout>
            </section>

            <section id="advanced-tips" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Advanced Seed Tips</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Best Practices</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Save seeds of all images you love</li>
                    <li>• Use seeds for A/B testing prompts</li>
                    <li>• Share seeds to recreate images for others</li>
                    <li>• Combine seed control with batch generation</li>
                    <li>• Document seed + all settings together</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">⚠️ Keep in Mind</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Seeds don't transfer across different models</li>
                    <li>• Changing resolution affects seed results</li>
                    <li>• Minor prompt changes = minor image changes</li>
                    <li>• Major prompt changes override seed influence</li>
                    <li>• Seeds are model + settings specific</li>
                  </ul>
                </div>
              </div>

              <div className="bg-card p-6 rounded-lg border border-border mt-6">
                <h3 className="font-semibold text-foreground mb-3">Common Seed Numbers</h3>
                <ul className="text-sm text-foreground/70 space-y-2">
                  <li><strong className="text-foreground">-1:</strong> Random seed (default, new each time)</li>
                  <li><strong className="text-foreground">0:</strong> Often produces consistent results (some users' favorite)</li>
                  <li><strong className="text-foreground">42:</strong> Popular test seed (the answer to everything!)</li>
                  <li><strong className="text-foreground">Any positive integer:</strong> Valid seed up to 2^32</li>
                </ul>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Seed Control Now <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          <section className="py-8 border-t border-border"><FeedbackButtons /></section>

          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/negative-prompts" className="text-foreground/70 hover:text-foreground transition-colors">← Negative Prompts</Link>
            <Link to="/docs/effective-prompts" className="text-foreground/70 hover:text-foreground transition-colors">Writing Effective Prompts →</Link>
          </div>
        </article>
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default SeedControlPage;
