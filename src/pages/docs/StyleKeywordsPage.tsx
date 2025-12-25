import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Palette, Copy, Brush, Camera, Sparkles, Layers } from "lucide-react";
import { toast } from "sonner";

const StyleKeywordsPage = () => {
  const copyKeyword = (keyword: string) => {
    navigator.clipboard.writeText(keyword);
    toast.success("Keyword copied!");
  };

  const styleCategories = [
    {
      title: "Art Movements & Styles",
      icon: Brush,
      keywords: [
        { name: "Impressionist", desc: "Soft, dreamy with visible brushstrokes" },
        { name: "Art Nouveau", desc: "Organic, flowing lines with nature motifs" },
        { name: "Art Deco", desc: "Geometric, glamorous, 1920s elegance" },
        { name: "Baroque", desc: "Dramatic, ornate, rich details" },
        { name: "Surrealist", desc: "Dream-like, impossible, Salvador Dalí style" },
        { name: "Minimalist", desc: "Clean, simple, essential elements only" },
        { name: "Pop Art", desc: "Bold colors, comic style, Andy Warhol" },
        { name: "Cubist", desc: "Geometric fragmentation, multiple perspectives" },
        { name: "Renaissance", desc: "Classical, realistic, religious themes" },
        { name: "Romanticism", desc: "Emotional, dramatic nature, sublime" }
      ]
    },
    {
      title: "Digital Art Styles",
      icon: Layers,
      keywords: [
        { name: "Cyberpunk", desc: "Neon, dystopian, high-tech low-life" },
        { name: "Vaporwave", desc: "80s aesthetic, pink/purple, retro tech" },
        { name: "Low poly", desc: "Geometric 3D, triangulated surfaces" },
        { name: "Pixel art", desc: "Retro gaming, blocky graphics" },
        { name: "Isometric", desc: "3D perspective without vanishing point" },
        { name: "Flat design", desc: "2D, no shadows, clean vectors" },
        { name: "Glassmorphism", desc: "Frosted glass, blur, transparency" },
        { name: "Neomorphism", desc: "Soft shadows, extruded elements" },
        { name: "Concept art", desc: "Entertainment industry pre-production" },
        { name: "Matte painting", desc: "Cinematic backgrounds, landscapes" }
      ]
    },
    {
      title: "Illustration Styles",
      icon: Palette,
      keywords: [
        { name: "Anime", desc: "Japanese animation style" },
        { name: "Manga", desc: "Japanese comic book style" },
        { name: "Studio Ghibli", desc: "Miyazaki's whimsical, detailed style" },
        { name: "Cartoon", desc: "Simplified, exaggerated features" },
        { name: "Comic book", desc: "Bold lines, action scenes, panels" },
        { name: "Children's book illustration", desc: "Warm, friendly, storytelling" },
        { name: "Botanical illustration", desc: "Scientific, detailed plants" },
        { name: "Fashion illustration", desc: "Elongated figures, stylized" },
        { name: "Ukiyo-e", desc: "Japanese woodblock print style" },
        { name: "Watercolor", desc: "Soft edges, translucent colors" }
      ]
    },
    {
      title: "Photography Styles",
      icon: Camera,
      keywords: [
        { name: "Cinematic", desc: "Movie-like, widescreen, color graded" },
        { name: "Portrait photography", desc: "Focus on face, shallow DOF" },
        { name: "Street photography", desc: "Candid, urban, documentary" },
        { name: "Product photography", desc: "Clean, commercial, studio lit" },
        { name: "Food photography", desc: "Appetizing, styled, warm tones" },
        { name: "Macro photography", desc: "Extreme close-up, tiny details" },
        { name: "Long exposure", desc: "Light trails, smooth water" },
        { name: "HDR photography", desc: "High dynamic range, vivid" },
        { name: "Black and white", desc: "Monochrome, dramatic contrast" },
        { name: "Polaroid", desc: "Vintage instant camera look" }
      ]
    }
  ];

  const lightingKeywords = [
    "Golden hour", "Blue hour", "Dramatic lighting", "Soft lighting",
    "Rim lighting", "Backlit", "Volumetric lighting", "Neon lighting",
    "Candlelight", "Moonlight", "Studio lighting", "Natural light",
    "Chiaroscuro", "High key", "Low key", "Ambient occlusion"
  ];

  const qualityKeywords = [
    "Highly detailed", "8K resolution", "Ultra HD", "Photorealistic",
    "Sharp focus", "Professional", "Masterpiece", "Award-winning",
    "Trending on ArtStation", "Unreal Engine", "Octane render", "Ray tracing",
    "Intricate details", "Fine details", "Hyperrealistic", "Studio quality"
  ];

  const moodKeywords = [
    "Ethereal", "Moody", "Serene", "Dynamic", "Mysterious", "Whimsical",
    "Epic", "Cozy", "Melancholic", "Vibrant", "Peaceful", "Intense",
    "Nostalgic", "Futuristic", "Romantic", "Dark fantasy"
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>Style Keywords Reference - AI Image Generation Vocabulary | PixCraft AI</title>
        <meta name="description" content="Complete reference guide of style keywords for AI image generation. Master art styles, lighting terms, quality modifiers, and mood descriptors for PixCraft AI." />
        <meta name="keywords" content="AI style keywords, image generation vocabulary, art style terms, prompt keywords, PixCraft AI styles, digital art keywords" />
        <link rel="canonical" href="https://pixcraftai.com/docs/style-keywords" />
        <meta property="og:title" content="Style Keywords Reference - AI Image Generation Vocabulary" />
        <meta property="og:description" content="Master the vocabulary of AI image generation with our comprehensive style keyword reference." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Sparkles className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Prompt Engineering</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Style Keywords Reference Guide
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Your comprehensive vocabulary for AI image generation. Click any keyword to copy it, 
            then add it to your prompts for enhanced control over your creations.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=1200&q=80" 
            alt="Diverse artistic styles and color palettes representing different AI image generation styles"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            Understanding style keywords unlocks limitless creative possibilities
          </figcaption>
        </figure>

        <div className="mb-12 p-6 bg-primary/5 border border-primary/20 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Copy className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground mb-2">Quick Copy Feature</h2>
              <p className="text-muted-foreground text-sm">
                Click any keyword to instantly copy it to your clipboard. Combine multiple keywords 
                in your prompts for unique, customized results.
              </p>
            </div>
          </div>
        </div>

        {styleCategories.map((category, categoryIndex) => (
          <section key={categoryIndex} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <category.icon className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-3">
              {category.keywords.map((keyword, keywordIndex) => (
                <Card 
                  key={keywordIndex}
                  className="border-border bg-card hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => copyKeyword(keyword.name)}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">{keyword.name}</p>
                      <p className="text-xs text-muted-foreground">{keyword.desc}</p>
                    </div>
                    <Copy className="h-4 w-4 text-muted-foreground" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">💡 Lighting Keywords</h2>
          <div className="flex flex-wrap gap-2">
            {lightingKeywords.map((keyword, index) => (
              <button
                key={index}
                onClick={() => copyKeyword(keyword)}
                className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors"
              >
                {keyword}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">✨ Quality Modifiers</h2>
          <div className="flex flex-wrap gap-2">
            {qualityKeywords.map((keyword, index) => (
              <button
                key={index}
                onClick={() => copyKeyword(keyword)}
                className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors"
              >
                {keyword}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">🎭 Mood & Atmosphere</h2>
          <div className="flex flex-wrap gap-2">
            {moodKeywords.map((keyword, index) => (
              <button
                key={index}
                onClick={() => copyKeyword(keyword)}
                className="px-3 py-2 bg-card border border-border rounded-lg text-sm text-foreground hover:bg-muted/50 transition-colors"
              >
                {keyword}
              </button>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Combining Keywords Effectively</h2>
          
          <div className="space-y-4">
            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">Example Combination 1: Fantasy Portrait</h3>
              <code className="text-sm text-muted-foreground block bg-card p-4 rounded-lg border border-border">
                "elven princess, <span className="text-primary">Art Nouveau</span> style, 
                <span className="text-primary"> ethereal</span>, <span className="text-primary">volumetric lighting</span>, 
                <span className="text-primary"> highly detailed</span>, <span className="text-primary">8K resolution</span>"
              </code>
            </div>

            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">Example Combination 2: Sci-Fi Scene</h3>
              <code className="text-sm text-muted-foreground block bg-card p-4 rounded-lg border border-border">
                "space station interior, <span className="text-primary">Cyberpunk</span>, 
                <span className="text-primary"> neon lighting</span>, <span className="text-primary">cinematic</span>, 
                <span className="text-primary"> Octane render</span>, <span className="text-primary">futuristic</span>"
              </code>
            </div>

            <div className="p-6 bg-muted/30 border border-border rounded-xl">
              <h3 className="font-semibold text-foreground mb-3">Example Combination 3: Nature Photography</h3>
              <code className="text-sm text-muted-foreground block bg-card p-4 rounded-lg border border-border">
                "misty forest, <span className="text-primary">golden hour</span>, 
                <span className="text-primary"> serene</span>, <span className="text-primary">photorealistic</span>, 
                <span className="text-primary"> sharp focus</span>, <span className="text-primary">professional</span>"
              </code>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Pro Tips</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Layer Your Styles</h3>
                <p className="text-muted-foreground text-sm">
                  Combine an art movement with a medium and lighting for unique results: 
                  "Impressionist + watercolor + golden hour"
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Use Specific Artists</h3>
                <p className="text-muted-foreground text-sm">
                  "In the style of [artist]" works well. Try combining two artists for 
                  interesting fusions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Match Mood to Content</h3>
                <p className="text-muted-foreground text-sm">
                  Align your mood keywords with your subject. "Ethereal" works great for fantasy, 
                  "intense" for action scenes.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Quality at the End</h3>
                <p className="text-muted-foreground text-sm">
                  Place quality modifiers at the end of your prompt. They act as final polish 
                  on your image.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Master Your Style</h2>
          <p className="text-muted-foreground mb-6">
            Apply these style keywords to your next creation and see the difference.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              Start Creating
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default StyleKeywordsPage;
