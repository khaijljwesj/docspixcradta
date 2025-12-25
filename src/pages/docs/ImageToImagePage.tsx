import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Upload, Wand2, Sliders, Download, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import featureImage from "@/assets/feature-image-to-image.jpg";

const tocItems = [
  { id: "what-is-img2img", title: "What is Image-to-Image?", level: 2 },
  { id: "how-it-works", title: "How It Works", level: 2 },
  { id: "use-cases", title: "Popular Use Cases", level: 2 },
  { id: "step-by-step", title: "Step-by-Step Guide", level: 2 },
  { id: "strength-settings", title: "Understanding Strength Settings", level: 2 },
  { id: "best-practices", title: "Best Practices", level: 2 },
  { id: "examples", title: "Before & After Examples", level: 2 },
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

const ImageToImagePage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta */}
      <title>Image-to-Image AI Transformation - PixCraft AI | Transform Photos with AI</title>
      <meta name="description" content="Learn how to use PixCraft AI's Image-to-Image feature to transform existing photos. Change styles, enhance quality, and create variations of your images using AI at pixcraftai.com." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/text-to-image" className="hover:text-foreground transition-colors">Core Features</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Image-to-Image</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Image-to-Image AI Transformation
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Transform your existing photos into stunning new creations with PixCraft AI's powerful Image-to-Image feature. Change styles, enhance quality, and create endless variations while preserving the essence of your original image.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                7 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Feature Image */}
          <div className="mb-10 rounded-lg overflow-hidden border border-border">
            <img 
              src={featureImage} 
              alt="PixCraft AI Image-to-Image transformation showing before and after comparison" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* What is Image-to-Image */}
            <section id="what-is-img2img" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is Image-to-Image Transformation?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>Image-to-Image (img2img)</strong> is an advanced AI technology that uses your existing photo as a reference to generate new images. Unlike text-to-image generation which creates images from scratch, img2img transforms your uploaded image based on your text prompt while maintaining the original composition, structure, and key elements.
              </p>
              <p className="text-foreground/80 mb-4">
                This powerful feature available at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a> is perfect for:
              </p>
              <ul className="space-y-2 text-foreground/80">
                <li>• Converting photos to different art styles</li>
                <li>• Enhancing and improving image quality</li>
                <li>• Creating variations of existing artwork</li>
                <li>• Transforming sketches into finished illustrations</li>
                <li>• Applying consistent styles across multiple images</li>
              </ul>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How Image-to-Image Works</h2>
              <p className="text-foreground/80 mb-4">
                The AI analyzes your uploaded image to understand its composition, colors, shapes, and structure. It then uses this information along with your text prompt to generate a new image that combines elements of both.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Upload className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Input Analysis</h3>
                  <p className="text-sm text-foreground/70">AI scans your image for composition, colors, edges, and key features.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Wand2 className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Prompt Integration</h3>
                  <p className="text-sm text-foreground/70">Your text prompt guides how the AI should transform the image.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Sliders className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Strength Control</h3>
                  <p className="text-sm text-foreground/70">Adjust how much the AI can deviate from your original image.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3">
                    <Download className="h-5 w-5 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Output Generation</h3>
                  <p className="text-sm text-foreground/70">Receive your transformed image in high resolution.</p>
                </div>
              </div>
            </section>

            {/* Use Cases */}
            <section id="use-cases" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Popular Use Cases for Image-to-Image</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎨 Style Conversion</h3>
                  <p className="text-sm text-foreground/70">Transform photographs into oil paintings, watercolors, anime, pixel art, or any artistic style you desire.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✨ Photo Enhancement</h3>
                  <p className="text-sm text-foreground/70">Improve lighting, add details, fix imperfections, and enhance overall image quality.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📝 Sketch to Art</h3>
                  <p className="text-sm text-foreground/70">Convert rough sketches and doodles into polished, professional-looking artwork.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🔄 Variation Creation</h3>
                  <p className="text-sm text-foreground/70">Generate multiple variations of the same concept for A/B testing or creative exploration.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🌅 Scene Modification</h3>
                  <p className="text-sm text-foreground/70">Change time of day, weather, seasons, or environment while keeping the main subject.</p>
                </div>
              </div>
            </section>

            {/* Step-by-Step Guide */}
            <section id="step-by-step" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Step-by-Step Guide</h2>
              <p className="text-foreground/80 mb-4">
                Follow these steps to transform your images with PixCraft AI:
              </p>

              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Upload Your Image</h3>
                    <p className="text-foreground/70">Click the upload button or drag and drop your image into the interface. Supported formats: JPG, PNG, WebP (max 10MB).</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Write Your Transformation Prompt</h3>
                    <p className="text-foreground/70">Describe how you want the image to be transformed. Example: "Convert to vibrant anime style with cherry blossoms"</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Adjust Strength Settings</h3>
                    <p className="text-foreground/70">Set the transformation strength (0.3-0.9). Lower values keep more of the original; higher values allow more creative freedom.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Generate & Compare</h3>
                    <p className="text-foreground/70">Click generate and compare results. Generate multiple variations to find your perfect transformation.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Strength Settings */}
            <section id="strength-settings" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Understanding Strength Settings</h2>
              <p className="text-foreground/80 mb-4">
                The <strong>strength parameter</strong> controls how much the AI can modify your original image. This is the most important setting for img2img.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Strength Guide</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[100px]">0.2 - 0.4:</span>
                    <span>Subtle changes. Best for color corrections, minor enhancements, and preserving most original details.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[100px]">0.5 - 0.6:</span>
                    <span>Balanced transformation. Good for style transfers while maintaining recognizable composition.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[100px]">0.7 - 0.8:</span>
                    <span>Major transformation. Significant style changes while keeping general structure.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[100px]">0.9+:</span>
                    <span>Creative freedom. Original image becomes a loose reference; results may vary significantly.</span>
                  </li>
                </ul>
              </div>

              <Callout type="tip">
                <strong>Start at 0.5:</strong> Begin with a medium strength and adjust based on results. It's easier to increase than to redo with lower strength.
              </Callout>
            </section>

            {/* Best Practices */}
            <section id="best-practices" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Best Practices for Image-to-Image</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Do This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Use high-quality source images</li>
                    <li>• Write detailed transformation prompts</li>
                    <li>• Start with medium strength settings</li>
                    <li>• Generate multiple variations</li>
                    <li>• Match aspect ratios when possible</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">❌ Avoid This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Using blurry or low-res images</li>
                    <li>• Extremely high strength for portraits</li>
                    <li>• Vague or contradictory prompts</li>
                    <li>• Expecting exact reproductions</li>
                    <li>• Ignoring the original composition</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Examples */}
            <section id="examples" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Before & After Examples</h2>
              <p className="text-foreground/80 mb-6">
                See what's possible with PixCraft AI's Image-to-Image transformation:
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Photo → Anime</h3>
                  <p className="text-sm text-foreground/70 mb-2"><strong>Prompt:</strong> "Convert to anime style, vibrant colors, Studio Ghibli aesthetic, detailed background"</p>
                  <p className="text-sm text-foreground/70"><strong>Strength:</strong> 0.65</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Sketch → Oil Painting</h3>
                  <p className="text-sm text-foreground/70 mb-2"><strong>Prompt:</strong> "Transform into classical oil painting, rich textures, dramatic lighting, museum quality"</p>
                  <p className="text-sm text-foreground/70"><strong>Strength:</strong> 0.75</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Day → Night Scene</h3>
                  <p className="text-sm text-foreground/70 mb-2"><strong>Prompt:</strong> "Convert to nighttime scene, city lights, starry sky, neon reflections, cyberpunk atmosphere"</p>
                  <p className="text-sm text-foreground/70"><strong>Strength:</strong> 0.55</p>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Image-to-Image Now <ArrowRight className="ml-2 h-4 w-4" />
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
            <Link to="/docs/text-to-image" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Text-to-Image Generation
            </Link>
            <Link to="/docs/style-transfer" className="text-foreground/70 hover:text-foreground transition-colors">
              Style Transfer →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default ImageToImagePage;
