import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Palette, Layers, Sparkles, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import featureImage from "@/assets/feature-style-transfer.jpg";

const tocItems = [
  { id: "what-is-style-transfer", title: "What is Style Transfer?", level: 2 },
  { id: "how-it-works", title: "How Style Transfer Works", level: 2 },
  { id: "available-styles", title: "Available Art Styles", level: 2 },
  { id: "using-style-transfer", title: "Using Style Transfer", level: 2 },
  { id: "custom-styles", title: "Custom Style References", level: 2 },
  { id: "tips-best-results", title: "Tips for Best Results", level: 2 },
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

const StyleTransferPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta */}
      <title>AI Style Transfer - PixCraft AI | Transform Photos into Art Styles</title>
      <meta name="description" content="Apply famous art styles to your photos with PixCraft AI Style Transfer. Convert images to Van Gogh, Monet, anime, and more artistic styles. Free AI art style conversion at pixcraftai.com." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/text-to-image" className="hover:text-foreground transition-colors">Core Features</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Style Transfer</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                AI Style Transfer: Transform Photos into Art
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Transform your ordinary photos into masterpieces inspired by famous artists and art movements. PixCraft AI's Style Transfer feature applies artistic styles from Van Gogh, Monet, anime, and more to your images instantly.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                6 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Feature Image */}
          <div className="mb-10 rounded-lg overflow-hidden border border-border">
            <img 
              src={featureImage} 
              alt="PixCraft AI Style Transfer showing Van Gogh artistic style applied to an image" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* What is Style Transfer */}
            <section id="what-is-style-transfer" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What is AI Style Transfer?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>AI Style Transfer</strong> is a revolutionary technology that separates the content of an image from its style, allowing you to apply the visual aesthetics of famous artworks or artistic movements to your own photos. Using deep neural networks, PixCraft AI can make your photos look like they were painted by Van Gogh, rendered in anime style, or created in countless other artistic styles.
              </p>
              <p className="text-foreground/80 mb-4">
                Available at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>, this feature is perfect for artists, content creators, marketers, and anyone who wants to add artistic flair to their images without manual editing skills.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Palette className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">50+ Art Styles</h3>
                  <p className="text-sm text-foreground/70">From classic masters to modern digital art</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Sparkles className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Instant Results</h3>
                  <p className="text-sm text-foreground/70">Transform images in seconds, not hours</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Layers className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Custom Styles</h3>
                  <p className="text-sm text-foreground/70">Use your own reference images</p>
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section id="how-it-works" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How Style Transfer Works</h2>
              <p className="text-foreground/80 mb-4">
                Style transfer uses convolutional neural networks (CNNs) to understand two key components of any image:
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Content Representation</h3>
                  <p className="text-sm text-foreground/70">The AI extracts high-level features from your photo - objects, faces, structures, and spatial arrangement. This ensures your photo's subject remains recognizable.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Style Representation</h3>
                  <p className="text-sm text-foreground/70">The AI captures textures, brushstrokes, color palettes, and patterns from the reference style. This defines the artistic look applied to your image.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Optimization & Blending</h3>
                  <p className="text-sm text-foreground/70">The AI generates a new image that combines your content with the artistic style, carefully balancing both to create a cohesive result.</p>
                </div>
              </div>
            </section>

            {/* Available Styles */}
            <section id="available-styles" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Available Art Styles</h2>
              <p className="text-foreground/80 mb-4">
                PixCraft AI offers a wide variety of pre-built art styles:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🎨 Classic Masters</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Van Gogh (Starry Night, Sunflowers)</li>
                    <li>• Monet (Impressionist)</li>
                    <li>• Picasso (Cubist)</li>
                    <li>• Da Vinci (Renaissance)</li>
                    <li>• Rembrandt (Baroque)</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🌸 Anime & Manga</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Studio Ghibli</li>
                    <li>• Makoto Shinkai</li>
                    <li>• Classic Anime</li>
                    <li>• Manga Line Art</li>
                    <li>• Chibi Style</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🖼️ Modern Art</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Pop Art (Warhol)</li>
                    <li>• Abstract Expressionism</li>
                    <li>• Minimalist</li>
                    <li>• Street Art / Graffiti</li>
                    <li>• Digital Surrealism</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-3">🎮 Digital Styles</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Pixel Art</li>
                    <li>• Low Poly 3D</li>
                    <li>• Cyberpunk Neon</li>
                    <li>• Watercolor Digital</li>
                    <li>• Comic Book</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Using Style Transfer */}
            <section id="using-style-transfer" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Use Style Transfer</h2>
              
              <div className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">1</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Select Style Transfer Mode</h3>
                    <p className="text-foreground/70">Navigate to the Style Transfer tab in the PixCraft AI interface at pixcraftai.com.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">2</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Upload Your Content Image</h3>
                    <p className="text-foreground/70">Upload the photo you want to transform. High-resolution images work best.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">3</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Choose Your Style</h3>
                    <p className="text-foreground/70">Browse the style gallery or upload a custom style reference image.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">4</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Adjust Style Intensity</h3>
                    <p className="text-foreground/70">Use the slider to control how strongly the style is applied (subtle to intense).</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center flex-shrink-0 text-foreground font-bold">5</div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Generate & Download</h3>
                    <p className="text-foreground/70">Click generate and download your stylized masterpiece in high resolution.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Custom Styles */}
            <section id="custom-styles" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Using Custom Style References</h2>
              <p className="text-foreground/80 mb-4">
                Beyond pre-built styles, you can upload your own style reference images for unique results:
              </p>

              <Callout type="info">
                <strong>Custom Style Tips:</strong> For best results, use style reference images with clear, consistent artistic elements. Avoid photos with mixed styles or too many visual elements.
              </Callout>

              <div className="bg-card p-6 rounded-lg border border-border mt-6">
                <h3 className="font-semibold text-foreground mb-3">Good Style References</h3>
                <ul className="text-sm text-foreground/70 space-y-2">
                  <li>• Artwork with consistent brushwork and texture</li>
                  <li>• Images with distinctive color palettes</li>
                  <li>• Patterns with clear, repeating elements</li>
                  <li>• Digital art with recognizable stylistic choices</li>
                </ul>
              </div>
            </section>

            {/* Tips */}
            <section id="tips-best-results" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Tips for Best Style Transfer Results</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">📷 Image Quality Matters</h3>
                  <p className="text-sm text-foreground/70">Start with high-resolution, well-lit photos. Blurry or dark images produce poor results.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎚️ Experiment with Intensity</h3>
                  <p className="text-sm text-foreground/70">Try different style intensity levels. Sometimes subtle application looks more natural than full intensity.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🖼️ Match Content to Style</h3>
                  <p className="text-sm text-foreground/70">Some styles work better with certain subjects. Landscapes suit Impressionism; portraits work well with Renaissance styles.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🔄 Try Multiple Styles</h3>
                  <p className="text-sm text-foreground/70">Generate the same image with different styles to find what works best for your specific photo.</p>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try Style Transfer Now <ArrowRight className="ml-2 h-4 w-4" />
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
            <Link to="/docs/image-to-image" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Image-to-Image
            </Link>
            <Link to="/docs/inpainting" className="text-foreground/70 hover:text-foreground transition-colors">
              Inpainting & Outpainting →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default StyleTransferPage;
