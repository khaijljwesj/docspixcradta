import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Scissors, Image, Download, Layers, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import featureImage from "@/assets/feature-bg-removal.jpg";

const tocItems = [
  { id: "what-is-bg-removal", title: "What is Background Removal?", level: 2 },
  { id: "how-it-works", title: "How It Works", level: 2 },
  { id: "step-by-step", title: "Step-by-Step Guide", level: 2 },
  { id: "use-cases", title: "Use Cases", level: 2 },
  { id: "output-formats", title: "Output Formats", level: 2 },
  { id: "tips-quality", title: "Tips for Quality Results", level: 2 },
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

const BackgroundRemovalPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta */}
      <title>AI Background Removal - PixCraft AI | Remove Image Backgrounds Instantly</title>
      <meta name="description" content="Remove backgrounds from images instantly with PixCraft AI. Free AI-powered background remover for product photos, portraits, and graphics. Get transparent PNG at pixcraftai.com." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/text-to-image" className="hover:text-foreground transition-colors">Core Features</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Background Removal</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                AI Background Removal Tool
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Remove backgrounds from any image in seconds with PixCraft AI's intelligent background removal tool. Perfect for product photography, portraits, graphic design, and social media content. Get clean, professional cutouts with transparent backgrounds instantly.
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
              alt="PixCraft AI Background Removal showing transparent background result" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* What is Background Removal */}
            <section id="what-is-bg-removal" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is AI Background Removal?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>AI Background Removal</strong> uses advanced machine learning to automatically detect the main subject in your image and separate it from the background. The result is a clean cutout with a transparent background (PNG) that you can use anywhere - on websites, marketing materials, social media, or composite images.
              </p>
              <p className="text-foreground/80 mb-4">
                Unlike traditional photo editing that requires hours of manual work with selection tools, PixCraft AI at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a> removes backgrounds in seconds with professional-quality edge detection.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Scissors className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Precise Edges</h3>
                  <p className="text-sm text-foreground/70">AI detects even hair and fur with precision</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Image className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Any Subject</h3>
                  <p className="text-sm text-foreground/70">Works with people, products, animals, objects</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Download className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Instant Download</h3>
                  <p className="text-sm text-foreground/70">Get high-res transparent PNG immediately</p>
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How Background Removal Works</h2>
              <p className="text-foreground/80 mb-4">
                Our AI uses a sophisticated segmentation model trained on millions of images to understand what constitutes a "subject" versus a "background":
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">1. Subject Detection</h3>
                  <p className="text-sm text-foreground/70">The AI analyzes your image to identify the main subject(s) - people, products, animals, or objects.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">2. Edge Refinement</h3>
                  <p className="text-sm text-foreground/70">Advanced algorithms refine the edges, handling difficult areas like hair, fur, transparent objects, and complex shapes.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">3. Alpha Mask Generation</h3>
                  <p className="text-sm text-foreground/70">A precise transparency mask is created, preserving semi-transparent areas and soft edges for natural blending.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">4. Output Creation</h3>
                  <p className="text-sm text-foreground/70">Your image is exported with a transparent background in high-quality PNG format.</p>
                </div>
              </div>
            </section>

            {/* Step-by-Step */}
            <section id="step-by-step" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Step-by-Step Guide</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Navigate to Background Removal</h3>
                    <p className="text-foreground/70">Go to pixcraftai.com and select the Background Removal tool from the main menu.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Upload Your Image</h3>
                    <p className="text-foreground/70">Drag and drop or click to upload. Supports JPG, PNG, and WebP formats up to 25MB.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Automatic Processing</h3>
                    <p className="text-foreground/70">The AI automatically detects and removes the background. This typically takes 2-5 seconds.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Review & Refine (Optional)</h3>
                    <p className="text-foreground/70">Preview the result. Use the eraser or restore brush for manual adjustments if needed.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">5</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Download or Replace Background</h3>
                    <p className="text-foreground/70">Download as transparent PNG, or choose a new background color/image.</p>
                  </div>
                </div>
              </div>

              <Callout type="tip">
                <strong>Batch Processing:</strong> Pro users can upload multiple images at once for bulk background removal - perfect for e-commerce product catalogs.
              </Callout>
            </section>

            {/* Use Cases */}
            <section id="use-cases" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Popular Use Cases</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🛍️ E-commerce</h3>
                  <p className="text-sm text-foreground/70">Create clean product photos with white or transparent backgrounds for Amazon, Shopify, eBay listings.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">👤 Portraits & Headshots</h3>
                  <p className="text-sm text-foreground/70">Professional headshots for LinkedIn, resumes, or ID photos with solid color backgrounds.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📱 Social Media</h3>
                  <p className="text-sm text-foreground/70">Create stickers, profile pictures, and graphics for Instagram, TikTok, YouTube thumbnails.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎨 Graphic Design</h3>
                  <p className="text-sm text-foreground/70">Isolate subjects for composite images, collages, posters, and marketing materials.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📊 Presentations</h3>
                  <p className="text-sm text-foreground/70">Add product images or team photos to slides without distracting backgrounds.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🖥️ Web Design</h3>
                  <p className="text-sm text-foreground/70">Create hero images, feature graphics, and UI elements with transparent backgrounds.</p>
                </div>
              </div>
            </section>

            {/* Output Formats */}
            <section id="output-formats" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Output Options</h2>
              
              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="flex items-center gap-2 mb-4">
                  <Layers className="h-5 w-5 text-cyan-400" />
                  <h3 className="font-semibold text-foreground">Available Outputs</h3>
                </div>
                <ul className="space-y-3 text-foreground/70">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Transparent PNG:</span>
                    <span>High-quality PNG with transparent background. Perfect for overlays and compositing.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Solid Color:</span>
                    <span>Replace background with any color. Popular choices: white, black, brand colors.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Custom Image:</span>
                    <span>Upload a background image to place your subject in a new environment.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">AI Background:</span>
                    <span>Generate a new AI background based on a text prompt (Pro feature).</span>
                  </li>
                </ul>
              </div>
            </section>

            {/* Tips */}
            <section id="tips-quality" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Tips for Quality Results</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Best Practices</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Use high-resolution images (at least 1000px)</li>
                    <li>• Ensure good contrast between subject and background</li>
                    <li>• Avoid images where subject blends with background</li>
                    <li>• Well-lit photos produce cleaner edges</li>
                    <li>• Simple backgrounds work better than complex ones</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">⚠️ Challenging Cases</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Very fine hair or fur (use refine brush)</li>
                    <li>• Transparent or semi-transparent objects</li>
                    <li>• Subjects similar in color to background</li>
                    <li>• Motion blur around edges</li>
                    <li>• Very small or complex subjects</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Remove Background Now <ArrowRight className="ml-2 h-4 w-4" />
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
            <Link to="/docs/inpainting" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Inpainting & Outpainting
            </Link>
            <Link to="/docs/batch-generation" className="text-foreground/70 hover:text-foreground transition-colors">
              Batch Generation →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default BackgroundRemovalPage;
