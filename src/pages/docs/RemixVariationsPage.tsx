import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shuffle, Sliders, Copy, Sparkles, RefreshCw, Layers, CheckCircle } from "lucide-react";

const RemixVariationsPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Remix & Variations - AI Image Variation Generator | PixCraft AI</title>
        <meta name="description" content="Create endless variations of your AI-generated images with PixCraft AI's Remix feature. Control variation strength, explore alternatives, and find your perfect image." />
        <meta name="keywords" content="AI image variations, remix images, image alternatives, variation generator, PixCraft AI remix, image exploration" />
        <link rel="canonical" href="https://pixcraftai.com/docs/remix-variations" />
        <meta property="og:title" content="Remix & Variations - AI Image Variation Generator" />
        <meta property="og:description" content="Generate endless variations and explore creative alternatives with AI." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Shuffle className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Tools & Features</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Remix & Variations: Explore Creative Alternatives
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Don't settle for your first result. Use PixCraft AI's Remix feature to generate 
            endless variations, explore different interpretations, and discover the perfect image.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80" 
            alt="Multiple image variations displayed in a grid showing creative exploration"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            Explore infinite creative possibilities with the Remix feature
          </figcaption>
        </figure>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">What is Remix?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Remix is PixCraft AI's variation generation tool that creates new versions of your images 
            while maintaining the core elements you love. It's like having infinite "redo" options, 
            each exploring a slightly different creative direction while staying true to your original vision.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                  <RefreshCw className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Quick Variations</h3>
                <p className="text-muted-foreground text-sm">
                  Generate multiple variations with a single click
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                  <Sliders className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Control Strength</h3>
                <p className="text-muted-foreground text-sm">
                  Adjust how different variations are from the original
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                  <Sparkles className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Guided Remix</h3>
                <p className="text-muted-foreground text-sm">
                  Add prompts to guide variations in specific directions
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Variation Strength Levels</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Control how different your variations are from the original image using the strength slider:
          </p>

          <div className="space-y-4">
            <div className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Subtle (10-30%)</h3>
                <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">Minor Changes</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Small adjustments to colors, lighting, and fine details. The overall composition 
                and subject remain nearly identical. Perfect for fine-tuning a nearly perfect image.
              </p>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "20%" }}></div>
              </div>
            </div>

            <div className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Moderate (40-60%)</h3>
                <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">Balanced</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Noticeable changes while preserving the main concept. May adjust poses, expressions, 
                background elements, and artistic interpretation. Ideal for exploring alternatives.
              </p>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "50%" }}></div>
              </div>
            </div>

            <div className="p-6 bg-card border border-border rounded-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Strong (70-100%)</h3>
                <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">Major Changes</span>
              </div>
              <p className="text-muted-foreground text-sm mb-4">
                Significant reinterpretation of the original. May change composition, style, and 
                major elements while keeping the core theme. Great for creative exploration.
              </p>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: "85%" }}></div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">How to Use Remix</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Select Your Image</h3>
                <p className="text-muted-foreground text-sm">
                  Start with any generated image or upload one. Click on the image to open the 
                  action menu, then select "Remix" or press R.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Set Variation Strength</h3>
                <p className="text-muted-foreground text-sm">
                  Use the strength slider to control how different the variations will be. Start 
                  with moderate (50%) if unsure, then adjust based on results.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Add Guidance (Optional)</h3>
                <p className="text-muted-foreground text-sm">
                  Optionally add a prompt to guide the variation. For example, "make it more dramatic" 
                  or "change the lighting to sunset" to direct the AI.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Generate Variations</h3>
                <p className="text-muted-foreground text-sm">
                  Choose how many variations to generate (1-4) and click "Generate." Compare 
                  results side-by-side and select your favorites.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Remix Modes</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <RefreshCw className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Random Remix</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Let the AI freely explore variations without specific guidance. Great for 
                  discovering unexpected creative directions you might not have considered.
                </p>
                <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  Best for: Initial exploration, creative inspiration
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Guided Remix</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Provide specific instructions to direct the variation. Tell the AI exactly 
                  what aspects to change while preserving others.
                </p>
                <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  Best for: Specific refinements, targeted changes
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Layers className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Style Remix</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Keep the composition but explore different artistic styles. Transform photos 
                  to paintings, switch art styles, or experiment with aesthetics.
                </p>
                <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  Best for: Style exploration, artistic experimentation
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Copy className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Batch Remix</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Generate multiple variations at once with different strength levels. Perfect 
                  for quickly exploring a range of possibilities.
                </p>
                <div className="text-xs text-muted-foreground bg-muted/50 p-2 rounded">
                  Best for: Rapid exploration, comparison shopping
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Creative Use Cases</h2>
          
          <div className="space-y-6">
            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">🎨 A/B Testing for Design</h3>
              <p className="text-muted-foreground text-sm">
                Create multiple versions of marketing images, product visuals, or design concepts 
                to test which resonates best with your audience. Generate 4+ variations and let 
                stakeholders vote on their favorite.
              </p>
            </div>

            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">📚 Character Development</h3>
              <p className="text-muted-foreground text-sm">
                Explore different versions of a character design—varying expressions, poses, 
                outfits, or ages. Use guided remix to request specific changes like "make them 
                look older" or "add a confident expression."
              </p>
            </div>

            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">🌅 Environmental Variations</h3>
              <p className="text-muted-foreground text-sm">
                Take a scene and explore different times of day, weather conditions, or seasons. 
                Generate the same landscape at sunrise, midday, sunset, and night to find the 
                perfect mood.
              </p>
            </div>

            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">🎭 Mood Exploration</h3>
              <p className="text-muted-foreground text-sm">
                Experiment with different emotional tones for your image. Transform a neutral 
                scene into something dramatic, peaceful, mysterious, or energetic using guided 
                remix with mood-specific prompts.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Pro Tips</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Iterate Progressively</h4>
                <p className="text-muted-foreground text-sm">
                  Start with subtle variations (20-30%) to find the right direction, then increase 
                  strength once you know what you're looking for.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Save Your Favorites</h4>
                <p className="text-muted-foreground text-sm">
                  Don't let great variations disappear. Save promising results to your collection 
                  even if they're not perfect—they might inspire future work.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Combine with Other Tools</h4>
                <p className="text-muted-foreground text-sm">
                  Use remix in combination with inpainting or upscaling. Remix to find the best 
                  version, then use other tools to perfect specific details.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Use Specific Guidance</h4>
                <p className="text-muted-foreground text-sm">
                  When using guided remix, be specific about what to change AND what to preserve. 
                  "Keep the pose but change the background to a forest" is clearer than "different background."
                </p>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Explore Infinite Possibilities</h2>
          <p className="text-muted-foreground mb-6">
            Stop settling for "good enough." Find your perfect image with Remix.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              <Shuffle className="h-5 w-5 mr-2" />
              Start Remixing
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default RemixVariationsPage;
