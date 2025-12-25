import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Square, RectangleHorizontal, RectangleVertical, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "what-are-aspect-ratios", title: "What Are Aspect Ratios?", level: 2 },
  { id: "available-ratios", title: "Available Aspect Ratios", level: 2 },
  { id: "choosing-right-ratio", title: "Choosing the Right Ratio", level: 2 },
  { id: "use-cases", title: "Aspect Ratio Use Cases", level: 2 },
  { id: "custom-dimensions", title: "Custom Dimensions", level: 2 },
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

const AspectRatiosPage = () => {
  return (
    <DocsLayout>
      <title>AI Image Aspect Ratios Guide - PixCraft AI | Image Dimensions for AI Art</title>
      <meta name="description" content="Complete guide to aspect ratios for AI image generation. Learn which dimensions work best for social media, prints, wallpapers, and more. Optimize your AI art at pixcraftai.com." />
      <meta name="keywords" content="aspect ratio AI image, image dimensions, 16:9 ratio, 1:1 square image, AI art size, PixCraft AI dimensions" />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/text-to-image" className="hover:text-foreground transition-colors">Generation Settings</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Aspect Ratios</span>
          </nav>

          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Complete Guide to AI Image Aspect Ratios
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Master aspect ratios to create perfectly sized AI images for any platform. Whether you need square Instagram posts, widescreen YouTube thumbnails, or vertical phone wallpapers, this comprehensive guide helps you choose the optimal dimensions for your AI-generated artwork at PixCraft AI.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 6 min read</span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          <div className="prose prose-invert max-w-none">
            
            <section id="what-are-aspect-ratios" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What Are Aspect Ratios in AI Image Generation?</h2>
              <p className="text-foreground/80 mb-4">
                An <strong>aspect ratio</strong> is the proportional relationship between an image's width and height. It's expressed as two numbers separated by a colon (like 16:9 or 1:1). In AI image generation, the aspect ratio determines the shape and dimensions of your output image.
              </p>
              <p className="text-foreground/80 mb-4">
                Understanding aspect ratios is crucial for creating <strong>AI-generated images</strong> that fit perfectly on your target platform without awkward cropping or black bars. At <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>, you can choose from multiple preset ratios or enter custom dimensions.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Square className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Square (1:1)</h3>
                  <p className="text-sm text-foreground/70">Equal width and height</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <RectangleHorizontal className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Landscape</h3>
                  <p className="text-sm text-foreground/70">Wider than tall (16:9, 4:3)</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <RectangleVertical className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Portrait</h3>
                  <p className="text-sm text-foreground/70">Taller than wide (9:16, 3:4)</p>
                </div>
              </div>
            </section>

            <section id="available-ratios" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Available Aspect Ratios in PixCraft AI</h2>
              
              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h3 className="font-semibold text-foreground mb-4">Preset Aspect Ratios</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Ratio</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Dimensions</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Best For</th>
                      </tr>
                    </thead>
                    <tbody className="text-foreground/70">
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">1:1 (Square)</td>
                        <td className="py-3 px-4">1024 × 1024</td>
                        <td className="py-3 px-4">Instagram posts, profile pictures, album art</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">16:9 (Widescreen)</td>
                        <td className="py-3 px-4">1920 × 1080</td>
                        <td className="py-3 px-4">YouTube thumbnails, desktop wallpapers, presentations</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">9:16 (Vertical)</td>
                        <td className="py-3 px-4">1080 × 1920</td>
                        <td className="py-3 px-4">Instagram Stories, TikTok, phone wallpapers</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">4:3 (Standard)</td>
                        <td className="py-3 px-4">1365 × 1024</td>
                        <td className="py-3 px-4">Traditional photos, presentations, prints</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">3:4 (Portrait)</td>
                        <td className="py-3 px-4">1024 × 1365</td>
                        <td className="py-3 px-4">Pinterest pins, portrait photography, posters</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4 font-medium text-foreground">21:9 (Ultra-wide)</td>
                        <td className="py-3 px-4">2560 × 1080</td>
                        <td className="py-3 px-4">Ultrawide monitors, cinematic banners</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4 font-medium text-foreground">3:2 (Classic)</td>
                        <td className="py-3 px-4">1536 × 1024</td>
                        <td className="py-3 px-4">DSLR standard, photo prints, magazines</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section id="choosing-right-ratio" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Choose the Right Aspect Ratio</h2>
              <p className="text-foreground/80 mb-4">
                Selecting the correct aspect ratio depends on where you'll use your AI-generated image. Consider these factors:
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📱 Platform Requirements</h3>
                  <p className="text-sm text-foreground/70">Each social media platform has optimal dimensions. Instagram prefers 1:1 or 4:5, while YouTube needs 16:9 for thumbnails.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎨 Composition Needs</h3>
                  <p className="text-sm text-foreground/70">Landscapes benefit from widescreen ratios (16:9), while portraits and characters look better in vertical formats (9:16, 3:4).</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🖨️ Print Dimensions</h3>
                  <p className="text-sm text-foreground/70">For physical prints, match your aspect ratio to standard print sizes (4×6 is 3:2, 8×10 is 4:5).</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📐 Subject Matter</h3>
                  <p className="text-sm text-foreground/70">Full-body portraits need vertical space, while group shots or environments work better horizontally.</p>
                </div>
              </div>
            </section>

            <section id="use-cases" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Aspect Ratio Use Cases by Platform</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">📸 Instagram</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Feed Posts: 1:1 (square) or 4:5 (portrait)</li>
                    <li>• Stories & Reels: 9:16 (vertical)</li>
                    <li>• Profile Picture: 1:1 (square)</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🎬 YouTube</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Thumbnails: 16:9 (1280×720)</li>
                    <li>• Channel Banner: 16:9 (2560×1440)</li>
                    <li>• Shorts: 9:16 (vertical)</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🎵 TikTok</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Videos: 9:16 (vertical)</li>
                    <li>• Profile Picture: 1:1 (square)</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">📌 Pinterest</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Standard Pins: 2:3 or 3:4</li>
                    <li>• Idea Pins: 9:16 (vertical)</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🖥️ Desktop Wallpapers</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Standard: 16:9 (1920×1080)</li>
                    <li>• 4K: 16:9 (3840×2160)</li>
                    <li>• Ultrawide: 21:9 (2560×1080)</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">📱 Phone Wallpapers</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• iPhone: 9:19.5 (1170×2532)</li>
                    <li>• Android: 9:16 to 9:20 varies</li>
                    <li>• Universal: 9:16 works for most</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="custom-dimensions" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Using Custom Dimensions</h2>
              <p className="text-foreground/80 mb-4">
                PixCraft AI Pro users can enter custom dimensions for specialized needs:
              </p>

              <Callout type="info">
                <strong>Custom Dimension Limits:</strong> Minimum 512px, maximum 2048px per side. Total pixel count affects generation time and credit usage.
              </Callout>

              <div className="bg-card p-6 rounded-lg border border-border mt-6">
                <h3 className="font-semibold text-foreground mb-3">When to Use Custom Dimensions</h3>
                <ul className="space-y-2 text-foreground/70">
                  <li>• Specific print sizes (11×14, A4, etc.)</li>
                  <li>• Website hero sections with exact requirements</li>
                  <li>• Game assets with precise specifications</li>
                  <li>• Marketing materials with brand guidelines</li>
                </ul>
              </div>
            </section>

            <section id="best-practices" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Best Practices for Aspect Ratios</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Do This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Plan your output platform first</li>
                    <li>• Use 1:1 for versatile, multi-platform use</li>
                    <li>• Match ratio to subject composition</li>
                    <li>• Generate multiple ratios for repurposing</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">❌ Avoid This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Stretching images to fit wrong ratios</li>
                    <li>• Extreme ratios (too wide/narrow)</li>
                    <li>• Cropping important elements post-generation</li>
                    <li>• Ignoring platform requirements</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Generate AI Images Now <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          <section className="py-8 border-t border-border"><FeedbackButtons /></section>

          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/batch-generation" className="text-foreground/70 hover:text-foreground transition-colors">← Batch Generation</Link>
            <Link to="/docs/models" className="text-foreground/70 hover:text-foreground transition-colors">AI Models →</Link>
          </div>
        </article>
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default AspectRatiosPage;
