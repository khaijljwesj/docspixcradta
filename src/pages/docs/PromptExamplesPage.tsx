import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Copy, Image, Palette, Camera, Mountain, User, Sparkles } from "lucide-react";
import { toast } from "sonner";

const PromptExamplesPage = () => {
  const copyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    toast.success("Prompt copied to clipboard!");
  };

  const promptCategories = [
    {
      title: "Portrait Photography",
      icon: User,
      prompts: [
        {
          title: "Cinematic Portrait",
          prompt: "Cinematic portrait of a weathered sea captain with grey beard, piercing blue eyes, wearing a worn fisherman's sweater, dramatic rim lighting, shallow depth of field, shot on Hasselblad, 85mm f/1.2, teal and orange color grading, professional photography",
          tags: ["Portrait", "Cinematic", "Professional"]
        },
        {
          title: "Fashion Editorial",
          prompt: "High fashion editorial portrait, elegant woman in flowing silk dress, wind-blown hair, standing in a field of lavender at golden hour, soft diffused lighting, Vogue magazine style, shot on Phase One IQ4, fashion photography masterpiece",
          tags: ["Fashion", "Editorial", "Golden Hour"]
        },
        {
          title: "Character Portrait",
          prompt: "Fantasy character portrait, elven warrior princess with silver hair and pointed ears, intricate golden armor with emerald gems, mystical forest background, ethereal lighting, digital painting, artstation trending, highly detailed",
          tags: ["Fantasy", "Character", "Digital Art"]
        }
      ]
    },
    {
      title: "Landscape & Nature",
      icon: Mountain,
      prompts: [
        {
          title: "Epic Mountain Vista",
          prompt: "Breathtaking mountain landscape at sunrise, snow-capped peaks reflecting in a crystal clear alpine lake, morning mist rising from the valleys, dramatic clouds painted in pink and gold, wide angle shot, National Geographic style photography, 8K resolution",
          tags: ["Landscape", "Mountains", "Sunrise"]
        },
        {
          title: "Enchanted Forest",
          prompt: "Mystical ancient forest with massive twisted trees, bioluminescent mushrooms and flowers glowing softly, rays of sunlight filtering through the canopy, magical atmosphere, fantasy concept art, detailed matte painting, ethereal mood",
          tags: ["Fantasy", "Forest", "Magical"]
        },
        {
          title: "Ocean Seascape",
          prompt: "Dramatic seascape with towering waves crashing against weathered sea stacks, stormy sky with breaking clouds and god rays, long exposure water motion, coastal photography, moody atmosphere, shot on Sony A7R IV, 16-35mm lens",
          tags: ["Seascape", "Dramatic", "Long Exposure"]
        }
      ]
    },
    {
      title: "Digital Art & Illustration",
      icon: Palette,
      prompts: [
        {
          title: "Cyberpunk City",
          prompt: "Cyberpunk megacity at night, towering neon-lit skyscrapers, flying vehicles between buildings, holographic advertisements, rain-soaked streets reflecting colorful lights, blade runner style, highly detailed digital art, cinematic composition, 4K",
          tags: ["Cyberpunk", "Sci-Fi", "City"]
        },
        {
          title: "Anime Character",
          prompt: "Beautiful anime girl with long flowing cherry blossom pink hair, wearing traditional Japanese kimono with floral patterns, holding a paper umbrella, cherry blossom petals falling, soft pastel colors, studio ghibli style, high quality anime art",
          tags: ["Anime", "Character", "Japanese"]
        },
        {
          title: "Abstract Concept",
          prompt: "Abstract visualization of human consciousness expanding into the cosmos, swirling galaxies merging with neural networks, vibrant cosmic colors, sacred geometry patterns, metaphysical concept art, surrealist style, trending on artstation",
          tags: ["Abstract", "Concept", "Cosmic"]
        }
      ]
    },
    {
      title: "Product & Commercial",
      icon: Camera,
      prompts: [
        {
          title: "Luxury Watch",
          prompt: "Luxury Swiss watch product photography, elegant timepiece with rose gold case and black leather strap, floating on dark reflective surface, dramatic studio lighting with subtle lens flares, ultra sharp focus, commercial advertising quality, 8K detail",
          tags: ["Product", "Luxury", "Commercial"]
        },
        {
          title: "Food Photography",
          prompt: "Gourmet chocolate dessert with raspberry coulis, artistic plating on black slate, dusted with gold leaf, steam rising gently, professional food photography, shallow depth of field, warm appetizing lighting, michelin star restaurant quality",
          tags: ["Food", "Gourmet", "Professional"]
        },
        {
          title: "Tech Product",
          prompt: "Sleek smartphone floating in mid-air, holographic interface elements surrounding it, futuristic gradient background transitioning from deep purple to electric blue, product showcase style, clean minimal aesthetic, tech advertisement, ultra realistic render",
          tags: ["Tech", "Product", "Futuristic"]
        }
      ]
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>Prompt Examples Gallery - AI Image Generation Prompts | PixCraft AI</title>
        <meta name="description" content="Explore our curated gallery of AI image generation prompts. Copy and use proven prompts for portraits, landscapes, digital art, and product photography." />
        <meta name="keywords" content="AI prompt examples, image generation prompts, prompt gallery, PixCraft AI prompts, copy paste prompts, AI art prompts" />
        <link rel="canonical" href="https://pixcraftai.com/docs/prompt-examples" />
        <meta property="og:title" content="Prompt Examples Gallery - AI Image Generation Prompts" />
        <meta property="og:description" content="Curated collection of proven AI prompts for stunning image generation." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Image className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Prompt Engineering</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Prompt Examples Gallery
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            A curated collection of high-quality prompts ready to use. Click to copy any prompt and 
            start creating stunning images immediately with PixCraft AI.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=1200&q=80" 
            alt="Gallery of diverse AI-generated artwork showcasing different styles and subjects"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            Each prompt has been tested and refined for optimal results
          </figcaption>
        </figure>

        <div className="mb-12 p-6 bg-primary/5 border border-primary/20 rounded-xl">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Sparkles className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground mb-2">How to Use These Prompts</h2>
              <p className="text-muted-foreground text-sm">
                Click the copy button on any prompt to copy it to your clipboard. Then paste it directly 
                into PixCraft AI's generation interface. Feel free to modify these prompts to match your 
                specific vision—they're designed as starting points for your creativity.
              </p>
            </div>
          </div>
        </div>

        {promptCategories.map((category, categoryIndex) => (
          <section key={categoryIndex} className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-primary/10 rounded-lg">
                <category.icon className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">{category.title}</h2>
            </div>

            <div className="space-y-4">
              {category.prompts.map((item, promptIndex) => (
                <Card key={promptIndex} className="border-border bg-card hover:bg-card/80 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => copyPrompt(item.prompt)}
                        className="shrink-0"
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy
                      </Button>
                    </div>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 font-mono bg-muted/50 p-4 rounded-lg">
                      {item.prompt}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        ))}

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Quick Reference Prompts</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 text-sm">Photorealistic Boost</h3>
                <code className="text-xs text-muted-foreground block bg-muted/50 p-2 rounded">
                  photorealistic, ultra detailed, 8K, sharp focus, professional photography
                </code>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 text-sm">Artistic Style</h3>
                <code className="text-xs text-muted-foreground block bg-muted/50 p-2 rounded">
                  digital painting, trending on artstation, concept art, highly detailed
                </code>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 text-sm">Cinematic Look</h3>
                <code className="text-xs text-muted-foreground block bg-muted/50 p-2 rounded">
                  cinematic lighting, movie still, anamorphic lens, color graded, dramatic
                </code>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 text-sm">Anime Style</h3>
                <code className="text-xs text-muted-foreground block bg-muted/50 p-2 rounded">
                  anime style, studio ghibli, high quality anime art, vibrant colors
                </code>
              </CardContent>
            </Card>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Try These Prompts Now</h2>
          <p className="text-muted-foreground mb-6">
            Copy any prompt and experience the power of PixCraft AI's image generation.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              Generate Images
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default PromptExamplesPage;
