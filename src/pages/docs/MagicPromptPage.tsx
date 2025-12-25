import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wand2, Sparkles, Zap, Brain, ArrowRight, CheckCircle, Settings } from "lucide-react";

const MagicPromptPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Magic Prompt Feature - AI-Enhanced Prompt Generation | PixCraft AI</title>
        <meta name="description" content="Discover PixCraft AI's Magic Prompt feature that automatically enhances your simple prompts into detailed, optimized descriptions for stunning AI image generation." />
        <meta name="keywords" content="magic prompt, AI prompt enhancement, automatic prompt optimization, PixCraft AI magic, prompt expansion, AI writing assistant" />
        <link rel="canonical" href="https://pixcraftai.com/docs/magic-prompt" />
        <meta property="og:title" content="Magic Prompt Feature - AI-Enhanced Prompt Generation" />
        <meta property="og:description" content="Let AI enhance your prompts automatically for better image generation results." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Wand2 className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Prompt Engineering</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Magic Prompt: AI-Powered Prompt Enhancement
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Transform simple ideas into detailed, optimized prompts with a single click. 
            Magic Prompt uses advanced AI to expand and enhance your descriptions for stunning results.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80" 
            alt="Magic wand representing AI-powered prompt enhancement for image generation"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            Magic Prompt: Your AI co-pilot for crafting perfect prompts
          </figcaption>
        </figure>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">What is Magic Prompt?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Magic Prompt is PixCraft AI's intelligent prompt enhancement feature that takes your basic 
            ideas and transforms them into comprehensive, detailed prompts optimized for image generation. 
            It's like having an expert prompt engineer working alongside you, automatically adding the 
            right details, styles, and quality modifiers to your descriptions.
          </p>

          <div className="bg-muted/30 border border-border rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              See Magic Prompt in Action
            </h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Your Input:</p>
                <p className="text-foreground bg-card p-3 rounded-lg border border-border">
                  "a cat in space"
                </p>
              </div>
              <div className="flex justify-center">
                <ArrowRight className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Magic Prompt Output:</p>
                <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                  "A majestic orange tabby cat floating gracefully in the cosmic void of deep space, 
                  surrounded by swirling nebulae in vibrant purples and blues, distant galaxies and 
                  twinkling stars in the background, the cat wearing a miniature astronaut helmet with 
                  visor reflection showing Earth, ethereal cosmic lighting, highly detailed fur texture, 
                  digital art style, 4K resolution, trending on artstation, cinematic composition"
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Key Benefits</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Zap className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Save Time</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  No need to spend minutes crafting the perfect prompt. Type your basic idea and let 
                  Magic Prompt do the heavy lifting in seconds.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Expert Knowledge</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Leverage AI knowledge of thousands of successful prompts. Get professional-quality 
                  descriptions without studying prompt engineering.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Better Results</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Enhanced prompts include optimal descriptors, style keywords, and quality modifiers 
                  that significantly improve image quality.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Settings className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Customizable</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Review and edit the enhanced prompt before generating. Add your personal touches 
                  or adjust any details to match your vision.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">How to Use Magic Prompt</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Enter Your Basic Idea</h3>
                <p className="text-muted-foreground text-sm">
                  Type a simple description of what you want to create. It can be as short as 
                  "sunset over mountains" or "robot playing chess."
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Click the Magic Prompt Button</h3>
                <p className="text-muted-foreground text-sm">
                  Look for the wand icon (✨) next to the prompt input field. Click it to activate 
                  the Magic Prompt enhancement.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Review the Enhanced Prompt</h3>
                <p className="text-muted-foreground text-sm">
                  The AI will generate an expanded version of your prompt with additional details, 
                  style descriptors, and quality modifiers. Review and edit if needed.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Generate Your Image</h3>
                <p className="text-muted-foreground text-sm">
                  Click generate to create your image using the enhanced prompt. Enjoy significantly 
                  improved results compared to basic prompts.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Magic Prompt Examples</h2>
          
          <div className="space-y-6">
            <div className="bg-muted/30 border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Example 1: Character Art</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Input:</p>
                  <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                    "warrior woman"
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-primary mb-2">Magic Prompt Output:</p>
                  <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                    "Fierce warrior woman with battle-scarred armor, intricate Celtic designs, 
                    windswept red hair, wielding a glowing runic sword, standing on a cliff 
                    overlooking a battlefield, dramatic storm clouds, epic fantasy art style, 
                    highly detailed, cinematic lighting, 4K resolution"
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Example 2: Architecture</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Input:</p>
                  <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                    "futuristic house"
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-primary mb-2">Magic Prompt Output:</p>
                  <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                    "Ultra-modern minimalist mansion with curved organic architecture, floor-to-ceiling 
                    smart glass windows, integrated vertical gardens, floating pool with infinity edge, 
                    sustainable solar roof panels, twilight photography, architectural digest cover, 
                    professional real estate photography, warm ambient lighting"
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 border border-border rounded-xl p-6">
              <h3 className="font-semibold text-foreground mb-4">Example 3: Abstract Art</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">Input:</p>
                  <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                    "music visualization"
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-primary mb-2">Magic Prompt Output:</p>
                  <p className="text-foreground bg-card p-3 rounded-lg border border-border text-sm">
                    "Abstract visualization of classical symphony, flowing ribbons of light representing 
                    different instruments, deep rich purples and golds swirling in harmony, musical 
                    notes transforming into ethereal butterflies, synesthetic experience rendered in 
                    digital art, vibrant colors on dark background, artistic masterpiece"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Pro Tips for Magic Prompt</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Include Key Style Words</h4>
                <p className="text-muted-foreground text-sm">
                  If you have a specific style in mind, include it in your input. "cyberpunk city" 
                  will give different results than just "city."
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Specify the Medium</h4>
                <p className="text-muted-foreground text-sm">
                  Adding "photo" vs "painting" vs "3D render" will guide the enhancement in different 
                  creative directions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Edit After Enhancement</h4>
                <p className="text-muted-foreground text-sm">
                  The enhanced prompt is a starting point. Feel free to remove elements you don't 
                  want or add specific details the AI didn't include.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Use Multiple Times</h4>
                <p className="text-muted-foreground text-sm">
                  Click Magic Prompt multiple times to get different variations. Each enhancement 
                  may take a slightly different creative direction.
                </p>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Experience the Magic</h2>
          <p className="text-muted-foreground mb-6">
            Let AI enhance your prompts and create stunning images with minimal effort.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              <Wand2 className="h-5 w-5 mr-2" />
              Try Magic Prompt
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default MagicPromptPage;
