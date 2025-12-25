import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Target, Layers, Sparkles, CheckCircle, PenTool } from "lucide-react";

const EffectivePromptsPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Writing Effective Prompts - AI Image Generation Guide | PixCraft AI</title>
        <meta name="description" content="Master the art of writing effective AI prompts for stunning image generation. Learn prompt structure, descriptive techniques, and best practices for PixCraft AI." />
        <meta name="keywords" content="AI prompt writing, effective prompts, image generation prompts, prompt engineering, PixCraft AI prompts, text to image prompts" />
        <link rel="canonical" href="https://pixcraftai.com/docs/effective-prompts" />
        <meta property="og:title" content="Writing Effective Prompts - AI Image Generation Guide" />
        <meta property="og:description" content="Master the art of writing effective AI prompts for stunning image generation results." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <PenTool className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Prompt Engineering</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Writing Effective Prompts for AI Image Generation
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Transform your creative vision into stunning AI-generated images by mastering the art of prompt engineering. 
            Learn proven techniques to craft prompts that consistently deliver exceptional results.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&q=80" 
            alt="Person writing creative prompts for AI image generation on a modern workspace"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            Crafting the perfect prompt is the key to unlocking AI's creative potential
          </figcaption>
        </figure>

        <nav className="mb-12 p-6 bg-muted/30 rounded-xl border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">Quick Navigation</h2>
          <ul className="grid md:grid-cols-2 gap-2 text-sm">
            <li><a href="#anatomy" className="text-primary hover:underline">Anatomy of a Perfect Prompt</a></li>
            <li><a href="#structure" className="text-primary hover:underline">Prompt Structure Formula</a></li>
            <li><a href="#descriptors" className="text-primary hover:underline">Power Descriptors</a></li>
            <li><a href="#common-mistakes" className="text-primary hover:underline">Common Mistakes to Avoid</a></li>
            <li><a href="#tips" className="text-primary hover:underline">Pro Tips & Techniques</a></li>
            <li><a href="#examples" className="text-primary hover:underline">Before & After Examples</a></li>
          </ul>
        </nav>

        <section id="anatomy" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">The Anatomy of a Perfect Prompt</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            A well-crafted prompt is like a detailed blueprint for the AI. It communicates your vision clearly and 
            leaves minimal room for misinterpretation. Understanding the key components of an effective prompt will 
            dramatically improve your results.
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Subject</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  The main focus of your image. Be specific about what you want to see - "a golden retriever puppy" 
                  is better than just "a dog."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Layers className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Style & Medium</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Define the artistic approach - oil painting, digital art, photograph, watercolor, 3D render, 
                  anime style, etc.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Lightbulb className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Lighting & Mood</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Set the atmosphere with lighting descriptors - golden hour, dramatic shadows, soft diffused light, 
                  neon glow, moonlit.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Quality Modifiers</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Enhance output quality with terms like "highly detailed," "8K resolution," "professional photography," 
                  "masterpiece."
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="structure" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">The Prompt Structure Formula</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Follow this proven formula to create consistently effective prompts:
          </p>

          <div className="bg-muted/30 border border-border rounded-xl p-6 mb-8">
            <code className="text-primary font-mono text-lg block mb-4">
              [Subject] + [Action/Pose] + [Environment] + [Style] + [Lighting] + [Quality]
            </code>
            <p className="text-muted-foreground text-sm">
              <strong>Example:</strong> "A majestic lion standing on a cliff edge, overlooking a vast savanna at sunset, 
              digital painting style, dramatic golden hour lighting, highly detailed, 4K resolution, trending on ArtStation"
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Start with the Subject</h4>
                <p className="text-muted-foreground text-sm">
                  Always lead with what you want to see. The AI prioritizes elements mentioned first.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Add Contextual Details</h4>
                <p className="text-muted-foreground text-sm">
                  Include setting, time of day, weather, and surrounding elements to create depth.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Finish with Style & Quality</h4>
                <p className="text-muted-foreground text-sm">
                  End your prompt with artistic style and quality modifiers to refine the output.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="descriptors" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Power Descriptors That Elevate Your Images</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-4">🎨 Art Styles</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Impressionist</li>
                <li>• Cyberpunk</li>
                <li>• Art Nouveau</li>
                <li>• Minimalist</li>
                <li>• Baroque</li>
                <li>• Studio Ghibli style</li>
              </ul>
            </div>

            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-4">💡 Lighting Terms</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Volumetric lighting</li>
                <li>• Rim lighting</li>
                <li>• Chiaroscuro</li>
                <li>• Ambient occlusion</li>
                <li>• Subsurface scattering</li>
                <li>• Bioluminescent</li>
              </ul>
            </div>

            <div className="p-6 bg-card border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-4">✨ Quality Boosters</h3>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Photorealistic</li>
                <li>• Ultra HD</li>
                <li>• Award-winning</li>
                <li>• Intricate details</li>
                <li>• Sharp focus</li>
                <li>• Professional</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="common-mistakes" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Common Mistakes to Avoid</h2>
          
          <div className="space-y-4">
            <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-xl">
              <h3 className="font-semibold text-foreground mb-2">❌ Being Too Vague</h3>
              <p className="text-muted-foreground text-sm mb-2">
                <strong>Bad:</strong> "A pretty picture of nature"
              </p>
              <p className="text-muted-foreground text-sm">
                <strong>Good:</strong> "A serene mountain lake at dawn with mist rising from the water, 
                surrounded by pine forests, photorealistic style"
              </p>
            </div>

            <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-xl">
              <h3 className="font-semibold text-foreground mb-2">❌ Conflicting Instructions</h3>
              <p className="text-muted-foreground text-sm mb-2">
                <strong>Bad:</strong> "A dark, bright, moody, cheerful scene"
              </p>
              <p className="text-muted-foreground text-sm">
                <strong>Good:</strong> "A moody scene with dramatic contrast between shadows and highlights"
              </p>
            </div>

            <div className="p-6 bg-destructive/10 border border-destructive/20 rounded-xl">
              <h3 className="font-semibold text-foreground mb-2">❌ Overloading with Details</h3>
              <p className="text-muted-foreground text-sm">
                Too many competing elements confuse the AI. Focus on 3-5 key descriptors that work together 
                rather than listing everything you can think of.
              </p>
            </div>
          </div>
        </section>

        <section id="tips" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Pro Tips for Better Results</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Use Artist References</h3>
                <p className="text-muted-foreground text-sm">
                  "In the style of [artist name]" can dramatically influence the output. Try combining 
                  multiple artists for unique results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Specify Camera Details</h3>
                <p className="text-muted-foreground text-sm">
                  For photorealistic images, include camera specs: "shot on Canon EOS R5, 85mm lens, 
                  f/1.4, bokeh background."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Iterate and Refine</h3>
                <p className="text-muted-foreground text-sm">
                  Start simple, generate, then add or modify terms based on results. Prompt engineering 
                  is an iterative process.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Use Negative Prompts</h3>
                <p className="text-muted-foreground text-sm">
                  Exclude unwanted elements with negative prompts: "no blur, no watermark, no text, 
                  no extra limbs."
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="examples" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Before & After Examples</h2>
          
          <div className="space-y-6">
            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-4">Portrait Photography</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-destructive mb-2">Basic Prompt:</p>
                  <p className="text-muted-foreground text-sm">"A woman portrait"</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-500 mb-2">Enhanced Prompt:</p>
                  <p className="text-muted-foreground text-sm">
                    "Portrait of a young woman with flowing auburn hair, soft natural makeup, 
                    looking over her shoulder, golden hour lighting, shallow depth of field, 
                    shot on Sony A7III, 85mm f/1.4, professional fashion photography"
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-4">Fantasy Landscape</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-destructive mb-2">Basic Prompt:</p>
                  <p className="text-muted-foreground text-sm">"A fantasy castle"</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-green-500 mb-2">Enhanced Prompt:</p>
                  <p className="text-muted-foreground text-sm">
                    "An ancient elven castle perched on a floating island, surrounded by waterfalls 
                    cascading into clouds, bioluminescent gardens, ethereal mist, fantasy concept art, 
                    matte painting style, highly detailed, 8K resolution, magical atmosphere"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Create Amazing Images?</h2>
          <p className="text-muted-foreground mb-6">
            Put your new prompt writing skills to the test with PixCraft AI's powerful generation tools.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              Start Creating Now
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default EffectivePromptsPage;
