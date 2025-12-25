import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Cpu, Sparkles, Palette, Camera, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "what-are-models", title: "What Are AI Models?", level: 2 },
  { id: "available-models", title: "Available Models", level: 2 },
  { id: "model-comparison", title: "Model Comparison", level: 2 },
  { id: "choosing-model", title: "How to Choose a Model", level: 2 },
  { id: "model-settings", title: "Model-Specific Settings", level: 2 },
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

const ModelsPage = () => {
  return (
    <DocsLayout>
      <title>AI Image Generation Models - PixCraft AI | Choose the Best AI Model</title>
      <meta name="description" content="Complete guide to AI image generation models. Compare Realistic, Anime, 3D Render, and Artistic models. Find the best AI model for your creative needs at pixcraftai.com." />
      <meta name="keywords" content="AI image model, stable diffusion, AI art generator, realistic AI images, anime AI generator, 3D render AI, PixCraft models" />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/aspect-ratios" className="hover:text-foreground transition-colors">Generation Settings</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Models</span>
          </nav>

          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                AI Image Generation Models Guide
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Discover the different AI models available in PixCraft AI and learn how to choose the perfect one for your creative project. From photorealistic images to anime-style artwork, each model is optimized for specific visual styles and use cases.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> 7 min read</span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          <div className="prose prose-invert max-w-none">
            
            <section id="what-are-models" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">What Are AI Image Generation Models?</h2>
              <p className="text-foreground/80 mb-4">
                <strong>AI models</strong> are the neural networks that power image generation. Each model is trained on different datasets and optimized for specific visual styles, resulting in distinct aesthetic outputs. Think of models as different artists - each has their own style, strengths, and specialties.
              </p>
              <p className="text-foreground/80 mb-4">
                At <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>, we offer multiple carefully curated models to ensure you can create exactly the type of image you envision, whether it's a photorealistic portrait, anime character, 3D product render, or abstract art.
              </p>

              <div className="grid md:grid-cols-4 gap-4 mt-6">
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Camera className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Realistic</h3>
                  <p className="text-xs text-foreground/70">Photorealistic output</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Sparkles className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Anime</h3>
                  <p className="text-xs text-foreground/70">Japanese art style</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Cpu className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">3D Render</h3>
                  <p className="text-xs text-foreground/70">CGI-style visuals</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border text-center">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center mb-3 mx-auto">
                    <Palette className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">Artistic</h3>
                  <p className="text-xs text-foreground/70">Creative styles</p>
                </div>
              </div>
            </section>

            <section id="available-models" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Available AI Models in PixCraft AI</h2>
              
              <div className="space-y-6">
                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Camera className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Realistic 3.0</h3>
                      <span className="text-xs text-cyan-400">Recommended • Most Popular</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 mb-3">Our flagship model for photorealistic images. Produces incredibly lifelike photographs, portraits, landscapes, and product shots with exceptional detail and natural lighting.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-muted rounded">Portraits</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Landscapes</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Products</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Architecture</span>
                  </div>
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Anime Pro</h3>
                      <span className="text-xs text-foreground/50">Stylized</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 mb-3">Optimized for anime and manga-style illustrations. Creates vibrant characters with clean lines, expressive eyes, and authentic Japanese animation aesthetics.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-muted rounded">Characters</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Manga</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Fan Art</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Visual Novels</span>
                  </div>
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Cpu className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">3D Render</h3>
                      <span className="text-xs text-foreground/50">CGI Quality</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 mb-3">Creates stunning 3D-style renders perfect for product visualization, game assets, and concept art. Produces clean CGI aesthetics with realistic materials and lighting.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-muted rounded">Products</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Game Assets</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Concept Art</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Characters</span>
                  </div>
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Palette className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Artistic</h3>
                      <span className="text-xs text-foreground/50">Creative</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 mb-3">Ideal for creative, stylized artwork and experimental visuals. Excels at impressionistic styles, abstract art, surrealism, and artistic interpretations.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-muted rounded">Abstract</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Surreal</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Impressionist</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Experimental</span>
                  </div>
                </div>

                <div className="bg-card p-6 rounded-lg border border-border">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Sparkles className="h-5 w-5 text-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">Illustration</h3>
                      <span className="text-xs text-foreground/50">Digital Art</span>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/70 mb-3">Designed for digital illustrations, book covers, and editorial art. Creates polished, professional illustrations with clean compositions and vibrant colors.</p>
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs px-2 py-1 bg-muted rounded">Book Covers</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Editorial</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Children's Art</span>
                    <span className="text-xs px-2 py-1 bg-muted rounded">Fantasy</span>
                  </div>
                </div>
              </div>
            </section>

            <section id="model-comparison" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Model Comparison Chart</h2>
              
              <div className="bg-card p-6 rounded-lg border border-border overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Model</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Realism</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Creativity</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Speed</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Best For</th>
                    </tr>
                  </thead>
                  <tbody className="text-foreground/70">
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">Realistic 3.0</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">Photos, Portraits</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">Anime Pro</td>
                      <td className="py-3 px-4">⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">Anime, Characters</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">3D Render</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐</td>
                      <td className="py-3 px-4">Products, Games</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">Artistic</td>
                      <td className="py-3 px-4">⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">Abstract, Surreal</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">Illustration</td>
                      <td className="py-3 px-4">⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">⭐⭐⭐⭐</td>
                      <td className="py-3 px-4">Books, Editorial</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="choosing-model" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">How to Choose the Right AI Model</h2>
              
              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎯 Define Your Goal</h3>
                  <p className="text-sm text-foreground/70">What type of image do you need? Photorealistic product shots → Realistic. Anime character → Anime Pro. Abstract art → Artistic.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🎨 Consider Your Style</h3>
                  <p className="text-sm text-foreground/70">Match the model to your desired aesthetic. Each model has distinct visual characteristics that define its output.</p>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">🧪 Experiment First</h3>
                  <p className="text-sm text-foreground/70">Try the same prompt across multiple models to see which produces results closest to your vision.</p>
                </div>
              </div>

              <Callout type="tip">
                <strong>Pro Tip:</strong> Start with Realistic 3.0 for most use cases. It's the most versatile and produces consistently high-quality results.
              </Callout>
            </section>

            <section id="model-settings" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Model-Specific Settings</h2>
              <p className="text-foreground/80 mb-4">
                Each model may respond differently to generation settings. Here are optimized settings for each:
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <ul className="space-y-3 text-foreground/70">
                  <li><strong className="text-foreground">Realistic 3.0:</strong> Works best with detailed, descriptive prompts. Include lighting and camera terms.</li>
                  <li><strong className="text-foreground">Anime Pro:</strong> Use anime-specific terms like "cel shading," character descriptors. Simpler prompts work well.</li>
                  <li><strong className="text-foreground">3D Render:</strong> Include material descriptions (metallic, glass, matte). Mention "octane render" or "unreal engine" for enhanced quality.</li>
                  <li><strong className="text-foreground">Artistic:</strong> Embrace creative freedom. Reference art movements (impressionism, surrealism) for style guidance.</li>
                  <li><strong className="text-foreground">Illustration:</strong> Specify illustration style (flat, vector, painted). Include color palette preferences.</li>
                </ul>
              </div>
            </section>

            <section id="best-practices" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Best Practices for Using AI Models</h2>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">✅ Do This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Match model to your content type</li>
                    <li>• Use model-appropriate prompt keywords</li>
                    <li>• Compare results across models</li>
                    <li>• Read model-specific documentation</li>
                  </ul>
                </div>
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">❌ Avoid This</h3>
                  <ul className="text-sm text-foreground/70 space-y-1">
                    <li>• Using Anime model for photorealism</li>
                    <li>• Expecting identical results across models</li>
                    <li>• Ignoring model strengths/weaknesses</li>
                    <li>• Using same prompt for all models</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Try All Models Now <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          <section className="py-8 border-t border-border"><FeedbackButtons /></section>

          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/aspect-ratios" className="text-foreground/70 hover:text-foreground transition-colors">← Aspect Ratios</Link>
            <Link to="/docs/advanced-params" className="text-foreground/70 hover:text-foreground transition-colors">Advanced Parameters →</Link>
          </div>
        </article>
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default ModelsPage;
