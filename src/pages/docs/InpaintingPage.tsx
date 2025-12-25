import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Eraser, Expand, MousePointer, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import featureImage from "@/assets/feature-inpainting.jpg";

const tocItems = [
  { id: "what-is-inpainting", title: "What is Inpainting?", level: 2 },
  { id: "what-is-outpainting", title: "What is Outpainting?", level: 2 },
  { id: "inpainting-guide", title: "How to Use Inpainting", level: 2 },
  { id: "outpainting-guide", title: "How to Use Outpainting", level: 2 },
  { id: "use-cases", title: "Popular Use Cases", level: 2 },
  { id: "tips-tricks", title: "Tips & Tricks", level: 2 },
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

const InpaintingPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta */}
      <title>AI Inpainting & Outpainting - PixCraft AI | Edit and Extend Images</title>
      <meta name="description" content="Learn AI inpainting to remove objects and edit parts of images, plus outpainting to extend image boundaries. Professional image editing tools at pixcraftai.com." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/text-to-image" className="hover:text-foreground transition-colors">Core Features</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Inpainting & Outpainting</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                AI Inpainting & Outpainting Guide
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Master the art of intelligent image editing with PixCraft AI. Remove unwanted objects, fix imperfections with inpainting, or expand your images beyond their original boundaries with outpainting - all powered by advanced AI technology.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                8 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Feature Image */}
          <div className="mb-10 rounded-lg overflow-hidden border border-border">
            <img 
              src={featureImage} 
              alt="PixCraft AI Inpainting and Outpainting visualization showing image extension capabilities" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* What is Inpainting */}
            <section id="what-is-inpainting" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is AI Inpainting?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>AI Inpainting</strong> is a powerful image editing technique that allows you to selectively edit specific areas of an image. By masking (selecting) parts of your image, you can remove unwanted objects, replace elements, or repair damaged areas - and the AI will intelligently fill in the masked regions to blend seamlessly with the surrounding content.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Eraser className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Object Removal</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Remove unwanted people, objects, watermarks, or distractions from your photos.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <MousePointer className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Object Replacement</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Replace specific elements with new content described in your prompt.</p>
                </div>
              </div>

              <Callout type="info">
                <strong>Pro Feature:</strong> Inpainting is available to all users at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline">pixcraftai.com</a>. Pro users get higher resolution outputs and priority processing.
              </Callout>
            </section>

            {/* What is Outpainting */}
            <section id="what-is-outpainting" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is AI Outpainting?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>AI Outpainting</strong> extends your image beyond its original boundaries. The AI analyzes your existing image and generates new content that seamlessly continues the scene in any direction you choose - left, right, up, or down.
              </p>
              <p className="text-foreground/80 mb-4">
                This is perfect for converting portrait images to landscape, adding more sky to photos, or creating wider panoramic views from regular photographs.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <Expand className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-semibold text-foreground">Outpainting Capabilities</h3>
                </div>
                <ul className="space-y-2 text-foreground/70">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">→</span>
                    <span>Extend images in any direction (left, right, top, bottom)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">→</span>
                    <span>Convert aspect ratios (portrait to landscape, square to wide)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">→</span>
                    <span>Add context to cropped images</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400">→</span>
                    <span>Create panoramic views from single photos</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Inpainting Guide */}
            <section id="inpainting-guide" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Use Inpainting</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Upload Your Image</h3>
                    <p className="text-foreground/70">Select the image you want to edit and navigate to the Inpainting tool.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Create Your Mask</h3>
                    <p className="text-foreground/70">Use the brush tool to paint over the areas you want to edit. Adjust brush size for precision. The masked area appears as a highlighted overlay.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Write Your Prompt (Optional)</h3>
                    <p className="text-foreground/70">For replacement: describe what should appear in the masked area. For removal: leave blank or describe the background.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Generate & Refine</h3>
                    <p className="text-foreground/70">Click generate. If results need adjustment, refine your mask or prompt and regenerate.</p>
                  </div>
                </div>
              </div>

              <Callout type="tip">
                <strong>Masking Tip:</strong> For best results, extend your mask slightly beyond the object you want to remove. This gives the AI more context to blend edges naturally.
              </Callout>
            </section>

            {/* Outpainting Guide */}
            <section id="outpainting-guide" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Use Outpainting</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Select Outpainting Mode</h3>
                    <p className="text-foreground/70">Upload your image and choose the Outpainting tool from the editor.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Choose Extension Direction</h3>
                    <p className="text-foreground/70">Select which direction(s) to extend: left, right, top, bottom, or multiple directions.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Set Extension Amount</h3>
                    <p className="text-foreground/70">Choose how much to extend (in pixels or percentage). Start with smaller extensions for better coherence.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Add Context Prompt</h3>
                    <p className="text-foreground/70">Describe what should appear in the extended area. Example: "continue the beach scene with palm trees and sunset sky"</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">5</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Generate & Iterate</h3>
                    <p className="text-foreground/70">Generate the extended image. You can outpaint multiple times to extend even further.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Use Cases */}
            <section id="use-cases" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Popular Use Cases</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">Inpainting Use Cases</h3>
                  <ul className="text-sm text-foreground/70 space-y-2">
                    <li>• Remove photobombers from vacation photos</li>
                    <li>• Erase watermarks or logos</li>
                    <li>• Fix skin blemishes in portraits</li>
                    <li>• Remove power lines from landscapes</li>
                    <li>• Replace closed eyes with open ones</li>
                    <li>• Change clothing or accessories</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">Outpainting Use Cases</h3>
                  <ul className="text-sm text-foreground/70 space-y-2">
                    <li>• Convert portrait photos to landscape</li>
                    <li>• Add more sky or foreground</li>
                    <li>• Create wide banners from square images</li>
                    <li>• Extend product photos for marketing</li>
                    <li>• Add context to cropped images</li>
                    <li>• Create panoramic artwork</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Tips & Tricks */}
            <section id="tips-tricks" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Tips & Tricks for Best Results</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎯 Precise Masking</h3>
                  <p className="text-sm text-foreground/70">Use smaller brush sizes for detailed edges. Zoom in for precision work around complex shapes.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📝 Descriptive Prompts</h3>
                  <p className="text-sm text-foreground/70">Be specific about what should replace the masked area. Include lighting, style, and texture details.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🔄 Iterative Approach</h3>
                  <p className="text-sm text-foreground/70">For large extensions, outpaint in smaller increments. This maintains better consistency.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🖼️ Match the Style</h3>
                  <p className="text-sm text-foreground/70">Describe the existing image style in your prompt to ensure seamless blending.</p>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Inpainting & Outpainting <ArrowRight className="ml-2 h-4 w-4" />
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
            <Link to="/docs/style-transfer" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Style Transfer
            </Link>
            <Link to="/docs/background-removal" className="text-foreground/70 hover:text-foreground transition-colors">
              Background Removal →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default InpaintingPage;
