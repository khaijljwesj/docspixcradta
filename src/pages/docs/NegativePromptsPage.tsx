import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Ban, AlertTriangle, CheckCircle, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import CodeBlock from "@/components/docs/CodeBlock";

const tocItems = [
  { id: "what-are-negative", title: "What Are Negative Prompts?", level: 2 },
  { id: "how-they-work", title: "How Negative Prompts Work", level: 2 },
  { id: "when-to-use", title: "When to Use Negative Prompts", level: 2 },
  { id: "common-negative", title: "Common Negative Prompt Terms", level: 2 },
  { id: "examples", title: "Negative Prompt Examples", level: 2 },
  { id: "best-practices", title: "Best Practices", level: 2 },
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

const NegativePromptsPage = () => {
  return (
    <DocsLayout>
      <title>Negative Prompts Guide - PixCraft AI | Exclude Unwanted Elements from AI Images</title>
      <meta name="description" content="Master negative prompts to exclude unwanted elements from AI-generated images. Learn what terms to use and how to improve image quality at pixcraftai.com." />
      <meta name="keywords" content="negative prompt AI, exclude elements AI image, stable diffusion negative prompt, AI art negative prompts, PixCraft negative prompts" />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/aspect-ratios" className="hover:text-foreground transition-colors">Generation Settings</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Negative Prompts</span>
          </nav>

          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Negative Prompts: Exclude Unwanted Elements
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Learn how to use negative prompts to tell the AI what NOT to include in your generated images. This powerful technique helps you avoid common issues like distorted hands, unwanted objects, and quality problems, resulting in cleaner, more professional AI art at PixCraft AI.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 6 min read</span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          <div className="prose prose-invert max-w-none">
            
            <section id="what-are-negative" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What Are Negative Prompts?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>Negative prompts</strong> are instructions that tell the AI what to avoid or exclude from your generated image. While your main prompt describes what you want, negative prompts describe what you don't want.
              </p>
              <p className="text-foreground/80 mb-4">
                Think of it like ordering food: "I'd like a pizza (positive prompt), but no olives or anchovies (negative prompt)." At <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>, negative prompts give you precise control over your output.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Positive Prompt</h3>
                  </div>
                  <p className="text-sm text-foreground/70">What you WANT in the image: subjects, style, colors, mood, lighting</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Ban className="h-5 w-5 text-red-400" />
                    <h3 className="font-semibold text-foreground">Negative Prompt</h3>
                  </div>
                  <p className="text-sm text-foreground/70">What you DON'T WANT: artifacts, distortions, unwanted elements, quality issues</p>
                </div>
              </div>
            </section>

            <section id="how-they-work" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How Negative Prompts Work</h2>
              <p className="text-foreground/80 mb-4">
                During the image generation process, the AI uses your negative prompt to steer away from certain concepts. When the AI considers adding an element, it checks if that element is penalized by your negative prompt and reduces its likelihood.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-3">Technical Explanation</h3>
                <p className="text-sm text-foreground/70">
                  Negative prompts work through classifier-free guidance. The AI calculates two directions: one toward your positive prompt and one away from your negative prompt. The final image is guided by both, creating output that matches what you want while avoiding what you don't.
                </p>
              </div>

              <Callout type="info">
                <strong>Pro Feature:</strong> Negative prompts are available to Pro users at PixCraft AI. Free users get optimized default negative prompts applied automatically.
              </Callout>
            </section>

            <section id="when-to-use" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">When to Use Negative Prompts</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🖐️ Fix Anatomical Issues</h3>
                  <p className="text-sm text-foreground/70">Avoid distorted hands, extra fingers, weird eyes, or unnatural body proportions that AI sometimes generates.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✨ Improve Image Quality</h3>
                  <p className="text-sm text-foreground/70">Exclude blurriness, noise, low resolution, compression artifacts, and other quality issues.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🚫 Remove Unwanted Objects</h3>
                  <p className="text-sm text-foreground/70">Keep specific items out of your image - watermarks, text, certain colors, or objects.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎨 Control Art Style</h3>
                  <p className="text-sm text-foreground/70">Exclude unwanted styles - "no cartoon style" for realism, "no photorealistic" for illustrations.</p>
                </div>
              </div>
            </section>

            <section id="common-negative" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Common Negative Prompt Terms</h2>
              <p className="text-foreground/80 mb-4">
                Here are the most effective negative prompt terms organized by category:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🔧 Quality Issues</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• blurry, out of focus</li>
                    <li>• low quality, low resolution</li>
                    <li>• pixelated, jpeg artifacts</li>
                    <li>• noise, grainy</li>
                    <li>• overexposed, underexposed</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🖐️ Anatomy Problems</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• extra fingers, missing fingers</li>
                    <li>• bad hands, deformed hands</li>
                    <li>• extra limbs, missing limbs</li>
                    <li>• bad anatomy, distorted</li>
                    <li>• mutated, disfigured</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">👤 Face/Portrait Issues</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• bad eyes, asymmetric eyes</li>
                    <li>• ugly, deformed face</li>
                    <li>• double face, multiple faces</li>
                    <li>• cropped head, cut off</li>
                    <li>• bad teeth, weird expression</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">📝 Unwanted Elements</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• watermark, signature</li>
                    <li>• text, logo, username</li>
                    <li>• frame, border</li>
                    <li>• duplicate, clone</li>
                    <li>• split image, collage</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="examples" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Negative Prompt Examples</h2>
              
              <div className="space-y-6">
                <div className="bg-card p-6 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">Universal Quality Negative Prompt</h3>
                  <p className="text-sm text-foreground/70 mb-3">Works well for most images:</p>
                  <CodeBlock 
                    language="text"
                    code="blurry, low quality, low resolution, bad anatomy, bad hands, extra fingers, missing fingers, deformed, distorted, disfigured, watermark, text, signature, ugly, duplicate"
                  />
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">Portrait/People Photography</h3>
                  <p className="text-sm text-foreground/70 mb-3">Optimized for human subjects:</p>
                  <CodeBlock 
                    language="text"
                    code="bad anatomy, bad hands, extra fingers, missing fingers, bad eyes, asymmetric eyes, crossed eyes, deformed face, ugly, disfigured, mutated, distorted proportions, extra limbs, cropped head, blurry, low quality"
                  />
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">Anime/Illustration</h3>
                  <p className="text-sm text-foreground/70 mb-3">For stylized artwork:</p>
                  <CodeBlock 
                    language="text"
                    code="bad anatomy, bad proportions, extra limbs, lowres, blurry, cropped, worst quality, low quality, normal quality, jpeg artifacts, watermark, username, signature"
                  />
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">Landscape/Nature</h3>
                  <p className="text-sm text-foreground/70 mb-3">For scenic images:</p>
                  <CodeBlock 
                    language="text"
                    code="blurry, out of focus, low quality, overexposed, underexposed, ugly, watermark, text, frame, border, people, humans, animals"
                  />
                </div>
              </div>
            </section>

            <section id="best-practices" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Best Practices for Negative Prompts</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Do This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Start with quality terms (blurry, low quality)</li>
                    <li>• Add anatomy fixes for people/animals</li>
                    <li>• Be specific about what to exclude</li>
                    <li>• Use commas to separate terms</li>
                    <li>• Build a template for your common use cases</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">❌ Avoid This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Don't make negative prompts too long</li>
                    <li>• Don't contradict your positive prompt</li>
                    <li>• Don't use negative for main subject control</li>
                    <li>• Don't expect 100% effectiveness</li>
                    <li>• Don't forget to adjust per-use-case</li>
                  </ul>
                </div>
              </div>

              <Callout type="warning">
                <strong>Important:</strong> Negative prompts guide the AI but don't guarantee perfect exclusion. Very prominent concepts may still appear occasionally. Combine with good positive prompts for best results.
              </Callout>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Negative Prompts <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          <section className="py-8 border-t border-border"><FeedbackButtons /></section>

          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/advanced-params" className="text-foreground/70 hover:text-foreground transition-colors">← Advanced Parameters</Link>
            <Link to="/docs/seed-control" className="text-foreground/70 hover:text-foreground transition-colors">Seed Control →</Link>
          </div>
        </article>
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default NegativePromptsPage;
