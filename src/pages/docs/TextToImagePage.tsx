import { Link } from "react-router-dom";
import { ChevronRight, Clock, ThumbsUp, ThumbsDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import CodeBlock from "@/components/docs/CodeBlock";

const tocItems = [
  { id: "introduction", title: "Introduction", level: 2 },
  { id: "how-it-works", title: "How It Works", level: 2 },
  { id: "writing-prompts", title: "Writing Prompts", level: 2 },
  { id: "basic-structure", title: "Basic Structure", level: 3 },
  { id: "advanced-tips", title: "Advanced Tips", level: 3 },
  { id: "models", title: "Available Models", level: 2 },
  { id: "settings", title: "Generation Settings", level: 2 },
  { id: "examples", title: "Example Gallery", level: 2 },
];

const TextToImagePage = () => {
  return (
    <DocsLayout>
      <div className="flex">
        <article className="flex-1 min-w-0 px-6 py-8 max-w-4xl mx-auto xl:mx-0 xl:max-w-none xl:pr-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">Text-to-Image Generation</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4">Text-to-Image Generation</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Transform your text descriptions into stunning, high-quality images using PixCraft AI's powerful generation models.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                8 min read
              </span>
              <span>Last updated: December 2025</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none">
            <section id="introduction" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Introduction</h2>
              <p className="text-muted-foreground mb-4">
                Text-to-Image generation is the core feature of PixCraft AI. Simply describe what you want to see, 
                and our advanced AI models will create it for you. Whether you're looking for photorealistic images, 
                artistic illustrations, or creative designs, PixCraft AI can bring your vision to life.
              </p>
              
              <Callout type="tip" title="Pro Tip">
                <p>The more specific and detailed your prompt, the better results you'll get. Include information about style, lighting, composition, and mood.</p>
              </Callout>
            </section>

            <section id="how-it-works" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">How It Works</h2>
              <p className="text-muted-foreground mb-4">
                Our text-to-image generation follows a simple three-step process:
              </p>
              
              <div className="grid gap-4 my-6">
                <div className="flex gap-4 p-4 rounded-lg border border-border bg-card">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Enter Your Prompt</h4>
                    <p className="text-sm text-muted-foreground">
                      Describe the image you want to create. Be as detailed as you like.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-lg border border-border bg-card">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Choose Settings</h4>
                    <p className="text-sm text-muted-foreground">
                      Select aspect ratio, model, and other generation parameters.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 rounded-lg border border-border bg-card">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Generate & Download</h4>
                    <p className="text-sm text-muted-foreground">
                      Click generate and get your image in seconds. Download or refine further.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="writing-prompts" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Writing Prompts</h2>
              
              <div id="basic-structure" className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Basic Structure</h3>
                <p className="text-muted-foreground mb-4">
                  A well-structured prompt typically includes these elements:
                </p>
                
                <CodeBlock
                  code={`[Subject] + [Setting/Environment] + [Style] + [Lighting] + [Additional Details]

Example:
"A majestic white wolf standing on a snowy mountain peak, 
dramatic sunset lighting, professional wildlife photography, 
sharp focus, 8K resolution, National Geographic style"`}
                  language="text"
                  filename="Prompt Structure"
                />
              </div>

              <div id="advanced-tips" className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Advanced Tips</h3>
                <ul className="list-disc pl-6 space-y-3 text-muted-foreground">
                  <li>
                    <strong className="text-foreground">Use specific art styles:</strong> Reference known styles like "oil painting", "watercolor", "digital art", or specific artists
                  </li>
                  <li>
                    <strong className="text-foreground">Describe lighting:</strong> "golden hour", "studio lighting", "dramatic shadows", "soft diffused light"
                  </li>
                  <li>
                    <strong className="text-foreground">Add technical terms:</strong> "depth of field", "bokeh", "wide angle lens", "macro photography"
                  </li>
                  <li>
                    <strong className="text-foreground">Specify quality:</strong> "highly detailed", "4K", "photorealistic", "masterpiece"
                  </li>
                </ul>

                <Callout type="info" title="Magic Prompt">
                  <p>Enable Magic Prompt to let our AI automatically enhance your prompt with optimal keywords and descriptions.</p>
                </Callout>
              </div>
            </section>

            <section id="models" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Available Models</h2>
              <p className="text-muted-foreground mb-4">
                Choose the right model for your creative needs:
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg border border-border bg-card gradient-border">
                  <h4 className="font-semibold text-foreground mb-2">Realistic 3.0</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    Our flagship model for photorealistic images with incredible detail and accuracy.
                  </p>
                  <span className="text-xs text-primary">Recommended</span>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">Anime</h4>
                  <p className="text-sm text-muted-foreground">
                    Optimized for anime and manga-style illustrations with vibrant colors.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">3D Render</h4>
                  <p className="text-sm text-muted-foreground">
                    Creates 3D-style renders perfect for product visualization and concepts.
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">Artistic</h4>
                  <p className="text-sm text-muted-foreground">
                    Ideal for creative, stylized artwork and experimental visuals.
                  </p>
                </div>
              </div>
            </section>

            <section id="settings" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Generation Settings</h2>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Setting</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Options</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">Aspect Ratio</td>
                      <td className="py-3 px-4">1:1, 16:9, 9:16, 4:3, 3:4</td>
                      <td className="py-3 px-4">Image dimensions ratio</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">Magic Prompt</td>
                      <td className="py-3 px-4">On / Off</td>
                      <td className="py-3 px-4">AI prompt enhancement</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4 font-medium text-foreground">Negative Prompt</td>
                      <td className="py-3 px-4">Custom text</td>
                      <td className="py-3 px-4">Elements to exclude (Pro)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-medium text-foreground">Seed</td>
                      <td className="py-3 px-4">Random / Fixed</td>
                      <td className="py-3 px-4">For reproducible results (Pro)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section id="examples" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Example Gallery</h2>
              <p className="text-muted-foreground mb-6">
                Here are some example prompts to inspire your creativity:
              </p>
              
              <div className="space-y-4">
                <div className="p-4 rounded-lg border border-border bg-card">
                  <p className="text-sm text-muted-foreground mb-2">Photorealistic</p>
                  <p className="text-foreground italic">
                    "A steaming cup of coffee on a wooden table, morning sunlight streaming through a window, 
                    cozy cafe atmosphere, shallow depth of field, food photography"
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <p className="text-sm text-muted-foreground mb-2">Fantasy Art</p>
                  <p className="text-foreground italic">
                    "An ancient dragon sleeping on a pile of gold coins in a crystal cave, 
                    bioluminescent plants, magical atmosphere, fantasy concept art, highly detailed"
                  </p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <p className="text-sm text-muted-foreground mb-2">Product Design</p>
                  <p className="text-foreground italic">
                    "Minimalist wireless earbuds floating on white background, 
                    soft shadows, product photography, studio lighting, ultra clean"
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Link
                  to="/docs/prompt-gallery"
                  className="text-primary hover:underline font-medium"
                >
                  View more examples in our Prompt Gallery →
                </Link>
              </div>
            </section>
          </div>

          {/* Feedback */}
          <div className="flex items-center gap-4 py-6 border-t border-border">
            <span className="text-sm text-muted-foreground">Was this helpful?</span>
            <Button variant="outline" size="sm" className="gap-2">
              <ThumbsUp className="h-4 w-4" /> Yes
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <ThumbsDown className="h-4 w-4" /> No
            </Button>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center py-8 border-t border-border">
            <Link
              to="/docs/faq"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="text-xs text-muted-foreground">Previous</p>
                <p className="font-medium">FAQ</p>
              </div>
            </Link>
            <Link
              to="/docs/image-to-image"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
            >
              <div>
                <p className="text-xs text-muted-foreground">Next</p>
                <p className="font-medium">Image-to-Image</p>
              </div>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default TextToImagePage;
