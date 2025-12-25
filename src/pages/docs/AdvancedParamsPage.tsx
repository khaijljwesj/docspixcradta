import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Sliders, Gauge, Zap, Settings, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "overview", title: "Advanced Parameters Overview", level: 2 },
  { id: "guidance-scale", title: "Guidance Scale (CFG)", level: 2 },
  { id: "sampling-steps", title: "Sampling Steps", level: 2 },
  { id: "samplers", title: "Samplers Explained", level: 2 },
  { id: "resolution", title: "Resolution Settings", level: 2 },
  { id: "recommended", title: "Recommended Settings", level: 2 },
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

const AdvancedParamsPage = () => {
  return (
    <DocsLayout>
      <title>Advanced AI Image Parameters - PixCraft AI | CFG, Steps, Samplers Guide</title>
      <meta name="description" content="Master advanced AI image generation settings. Learn about Guidance Scale (CFG), sampling steps, samplers, and resolution. Fine-tune your AI art at pixcraftai.com." />
      <meta name="keywords" content="CFG scale, guidance scale, sampling steps, AI image sampler, stable diffusion settings, AI art parameters, PixCraft advanced" />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/aspect-ratios" className="hover:text-foreground transition-colors">Generation Settings</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Advanced Parameters</span>
          </nav>

          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Advanced AI Image Generation Parameters
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Take full control of your AI image generation with advanced parameters. This comprehensive guide explains CFG Scale, Sampling Steps, Samplers, and other technical settings that can dramatically improve your results at PixCraft AI.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 8 min read</span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          <div className="prose prose-invert max-w-none">
            
            <section id="overview" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Understanding Advanced Parameters</h2>
              <p className="text-foreground/80 mb-4">
                While default settings work well for most users, <strong>advanced parameters</strong> give you granular control over how the AI generates your images. These settings affect image quality, prompt adherence, generation speed, and artistic style at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>.
              </p>

              <div className="grid md:grid-cols-4 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Gauge className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">CFG Scale</h3>
                  <p className="text-xs text-foreground/70">Prompt adherence</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Sliders className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">Steps</h3>
                  <p className="text-xs text-foreground/70">Image quality</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Zap className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">Sampler</h3>
                  <p className="text-xs text-foreground/70">Generation algorithm</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Settings className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">Resolution</h3>
                  <p className="text-xs text-foreground/70">Output size</p>
                </div>
              </div>

              <Callout type="info">
                <strong>Pro Feature:</strong> Advanced parameters are available to Pro and Team plan subscribers. Free users get optimized default settings.
              </Callout>
            </section>

            <section id="guidance-scale" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Guidance Scale (CFG Scale)</h2>
              <p className="text-foreground/80 mb-4">
                <strong>Guidance Scale</strong>, also known as <strong>CFG (Classifier-Free Guidance) Scale</strong>, controls how closely the AI follows your text prompt. It's one of the most impactful settings for controlling output quality.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h3 className="font-semibold text-foreground mb-4">CFG Scale Values Explained</h3>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[80px]">1-4:</span>
                    <span><strong>Low CFG</strong> - Very creative, AI takes liberties. May ignore parts of your prompt. Good for abstract, experimental art.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[80px]">5-7:</span>
                    <span><strong>Balanced</strong> - Sweet spot for most images. Good prompt adherence while maintaining natural quality.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[80px]">8-12:</span>
                    <span><strong>High CFG</strong> - Strict prompt following. Images may look more saturated or stylized.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[80px]">13-20:</span>
                    <span><strong>Very High</strong> - Extreme prompt adherence. Can cause artifacts, over-saturation, or distortion.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card p-4 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">💡 Recommended CFG Scale</h3>
                <p className="text-sm text-foreground/70">Start with <strong>7</strong> for most images. Increase to 9-10 for precise prompt following. Decrease to 4-5 for more creative, dreamy results.</p>
              </div>
            </section>

            <section id="sampling-steps" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Sampling Steps</h2>
              <p className="text-foreground/80 mb-4">
                <strong>Sampling steps</strong> determine how many iterations the AI uses to refine the image from noise to final output. More steps generally mean higher quality but longer generation times.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h3 className="font-semibold text-foreground mb-4">Steps Value Guide</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 px-3 text-foreground font-semibold">Steps</th>
                        <th className="text-left py-2 px-3 text-foreground font-semibold">Quality</th>
                        <th className="text-left py-2 px-3 text-foreground font-semibold">Speed</th>
                        <th className="text-left py-2 px-3 text-foreground font-semibold">Use Case</th>
                      </tr>
                    </thead>
                    <tbody className="text-foreground/70">
                      <tr className="border-b border-border/50">
                        <td className="py-2 px-3">10-20</td>
                        <td className="py-2 px-3">Basic</td>
                        <td className="py-2 px-3">⚡ Fast</td>
                        <td className="py-2 px-3">Quick previews, testing prompts</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-2 px-3">25-35</td>
                        <td className="py-2 px-3">Good</td>
                        <td className="py-2 px-3">⚡⚡ Medium</td>
                        <td className="py-2 px-3">General use, balanced quality</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-2 px-3">40-60</td>
                        <td className="py-2 px-3">High</td>
                        <td className="py-2 px-3">⚡⚡⚡ Slower</td>
                        <td className="py-2 px-3">Final renders, detailed images</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-3">70-100+</td>
                        <td className="py-2 px-3">Maximum</td>
                        <td className="py-2 px-3">🐢 Slow</td>
                        <td className="py-2 px-3">Professional work (diminishing returns)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <Callout type="tip">
                <strong>Efficiency Tip:</strong> Beyond 50 steps, quality improvements become minimal. Use 30-40 steps for the best balance of quality and speed.
              </Callout>
            </section>

            <section id="samplers" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Samplers Explained</h2>
              <p className="text-foreground/80 mb-4">
                <strong>Samplers</strong> are algorithms that control how the AI progressively removes noise to create your image. Different samplers produce different aesthetic qualities and work best with different step counts.
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Euler (Recommended for Beginners)</h3>
                  <p className="text-sm text-foreground/70">Simple, fast, and produces consistent results. Great all-around choice for most images. Works well with 20-50 steps.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Euler Ancestral (Euler a)</h3>
                  <p className="text-sm text-foreground/70">Adds randomness for more creative, varied outputs. Each generation is unique even with same seed. Good for exploration.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">DPM++ 2M Karras</h3>
                  <p className="text-sm text-foreground/70">High-quality sampler with excellent detail. Converges quickly - can use fewer steps. Popular for final renders.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">DPM++ SDE Karras</h3>
                  <p className="text-sm text-foreground/70">Stochastic sampler for fine details and textures. Excellent for photorealistic images. Requires more steps (40+).</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">DDIM</h3>
                  <p className="text-sm text-foreground/70">Deterministic sampler - same seed always gives same result. Faster convergence. Good for reproducible results.</p>
                </div>
              </div>
            </section>

            <section id="resolution" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Resolution Settings</h2>
              <p className="text-foreground/80 mb-4">
                Higher resolutions produce more detailed images but require more processing power and credits. PixCraft AI offers multiple resolution tiers.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Available Resolutions</h3>
                <ul className="space-y-3 text-foreground/70">
                  <li><strong className="text-foreground">Standard (512-768px):</strong> Fast generation, good for previews and social media. 1 credit.</li>
                  <li><strong className="text-foreground">HD (1024px):</strong> High-quality for most uses. Excellent detail. 1.5 credits.</li>
                  <li><strong className="text-foreground">Full HD (1536px):</strong> Professional quality, great for prints. 2 credits.</li>
                  <li><strong className="text-foreground">4K (2048px):</strong> Maximum detail, large prints, professional work. 3 credits. (Pro only)</li>
                </ul>
              </div>
            </section>

            <section id="recommended" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Recommended Parameter Combinations</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🚀 Quick Preview</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• CFG Scale: 7</li>
                    <li>• Steps: 20</li>
                    <li>• Sampler: Euler</li>
                    <li>• Resolution: 512px</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">⚖️ Balanced Quality</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• CFG Scale: 7</li>
                    <li>• Steps: 30</li>
                    <li>• Sampler: DPM++ 2M Karras</li>
                    <li>• Resolution: 1024px</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">✨ High Quality</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• CFG Scale: 7.5</li>
                    <li>• Steps: 40</li>
                    <li>• Sampler: DPM++ SDE Karras</li>
                    <li>• Resolution: 1536px</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🎨 Creative/Artistic</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• CFG Scale: 5</li>
                    <li>• Steps: 35</li>
                    <li>• Sampler: Euler a</li>
                    <li>• Resolution: 1024px</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Advanced Settings <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          <section className="py-8 border-t border-border"><FeedbackButtons /></section>

          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/models" className="text-foreground/70 hover:text-foreground transition-colors">← Models</Link>
            <Link to="/docs/negative-prompts" className="text-foreground/70 hover:text-foreground transition-colors">Negative Prompts →</Link>
          </div>
        </article>
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default AdvancedParamsPage;
