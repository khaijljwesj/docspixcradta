import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { ImageIcon, Sparkles, Zap, Target, Clock, CheckCircle, Palette, Wand2, Layers, Settings } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";

const ImageGeneratorPage = () => {
  const faqs = [
    {
      question: "What is an AI Image Generator?",
      answer: "An AI Image Generator creates unique images from text descriptions (prompts). Simply describe what you want to see, and our AI transforms your words into stunning visuals in seconds."
    },
    {
      question: "What types of images can I create?",
      answer: "You can create virtually anything: photorealistic images, digital art, illustrations, anime, logos, concept art, product mockups, landscapes, portraits, abstract art, and much more."
    },
    {
      question: "Do I own the images I generate?",
      answer: "Yes! Images you generate with PixCraft AI are yours to use for personal and commercial projects. You have full rights to your creations."
    },
    {
      question: "What makes PixCraft AI different from other generators?",
      answer: "PixCraft AI offers multiple AI models, advanced parameters, batch generation, and intuitive tools like our Prompt Genie – all in one platform designed for both beginners and professionals."
    },
    {
      question: "How long does it take to generate an image?",
      answer: "Most images are generated in 5-30 seconds depending on the complexity and resolution. Higher quality settings may take slightly longer."
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>AI Image Generator - Create Stunning Art from Text | PixCraft AI</title>
        <meta name="description" content="Generate stunning AI images from text prompts. Create photorealistic photos, digital art, illustrations, and more with PixCraft AI's powerful image generator." />
        <meta name="keywords" content="AI image generator, text to image, AI art generator, create AI images, AI artwork, image generation, AI pictures" />
        <link rel="canonical" href="https://pixcraftai.com/image-gen" />
        <meta property="og:title" content="AI Image Generator - Create Stunning Art from Text | PixCraft AI" />
        <meta property="og:description" content="Transform text into stunning visuals. Generate photorealistic images, digital art, and illustrations with our powerful AI." />
        <meta property="og:url" content="https://pixcraftai.com/image-gen" />
        <meta property="og:type" content="website" />
      </Helmet>

      <StructuredData
        type="Article"
        title="AI Image Generator - Create Stunning Art from Text"
        description="Generate stunning AI images from text prompts. Create photorealistic photos, digital art, illustrations, and more."
        url="https://pixcraftai.com/image-gen"
        faqs={faqs}
      />

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <ImageIcon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">AI Image Generator</h1>
                <p className="text-foreground/60">Transform words into stunning visuals</p>
              </div>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Imagine any image – and watch it come to life. <strong>PixCraft AI's Image Generator</strong> transforms your text descriptions into breathtaking visuals, from photorealistic photos to stunning digital art, all in seconds.
            </p>

            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1614729939124-032d1e6c9945?w=1200&h=600&fit=crop" 
                alt="AI-generated artwork showcasing the power of text-to-image generation"
                className="w-full h-64 object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                <span className="text-foreground font-medium">Create any image you can imagine</span>
              </div>
            </div>
          </header>

          {/* The Problem Section */}
          <section className="mb-10" aria-labelledby="problem-section">
            <h2 id="problem-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-destructive" />
              The Visual Content Challenge
            </h2>
            
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-6">
              <p className="text-foreground/80 mb-4">
                Creating visual content has never been more important – or more challenging:
              </p>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Hiring designers is expensive and time-consuming</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Stock photos look generic and overused</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Learning complex design software takes months</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Finding the perfect image for your vision is nearly impossible</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Creative ideas stuck in your head with no way to visualize them</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="mb-10" aria-labelledby="solution-section">
            <h2 id="solution-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              The Solution: AI Image Generation
            </h2>

            <p className="text-foreground/80 mb-6">
              <strong>PixCraft AI</strong> puts the power of professional image creation in your hands. No design skills needed – just describe what you want in plain English, and watch as our AI brings your vision to life with stunning accuracy.
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">✨ From Words to Art in Seconds</h3>
              <div className="space-y-4">
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">📝 Your prompt:</p>
                  <p className="text-foreground">"A cozy coffee shop interior with warm lighting, plants on wooden shelves, rain on the windows"</p>
                </div>
                <div className="flex justify-center">
                  <Wand2 className="h-6 w-6 text-primary animate-pulse" />
                </div>
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">🎨 AI creates:</p>
                  <p className="text-foreground text-sm">A photorealistic image of your exact vision – warm, inviting, and ready to use in seconds.</p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mb-10" aria-labelledby="how-it-works">
            <h2 id="how-it-works" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              How It Works
            </h2>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">1</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Describe Your Image</h3>
                  <p className="text-sm text-foreground/70">Type what you want to see in simple, natural language</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">AI Generation</h3>
                  <p className="text-sm text-foreground/70">Our AI interprets your vision and creates unique artwork</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Download & Use</h3>
                  <p className="text-sm text-foreground/70">Get high-resolution images ready for any purpose</p>
                </CardContent>
              </Card>
            </div>

            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=1200&h=500&fit=crop" 
                alt="Creative digital art and AI-generated imagery"
                className="w-full h-56 object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-10" aria-labelledby="features-section">
            <h2 id="features-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Layers className="h-6 w-6 text-primary" />
              Powerful Features
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Palette className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Multiple Art Styles</h3>
                  <p className="text-sm text-foreground/70">
                    Create photorealistic images, anime, oil paintings, watercolors, 3D renders, pixel art, and countless other styles.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Settings className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Advanced Controls</h3>
                  <p className="text-sm text-foreground/70">
                    Fine-tune aspect ratio, resolution, guidance scale, and other parameters for perfect results.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Layers className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Batch Generation</h3>
                  <p className="text-sm text-foreground/70">
                    Generate multiple variations at once to find the perfect image for your needs.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Zap className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Lightning Fast</h3>
                  <p className="text-sm text-foreground/70">
                    Get high-quality images in seconds, not minutes. Create more, wait less.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* What You Can Create Section */}
          <section className="mb-10" aria-labelledby="create-section">
            <h2 id="create-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Wand2 className="h-6 w-6 text-primary" />
              What You Can Create
            </h2>

            <div className="grid md:grid-cols-3 gap-4">
              {[
                { title: "📸 Photorealistic Images", desc: "Lifelike photos of people, places, and products" },
                { title: "🎨 Digital Art", desc: "Stunning illustrations and concept art" },
                { title: "🌅 Landscapes", desc: "Breathtaking nature scenes and environments" },
                { title: "👤 Portraits", desc: "Character designs and portrait artwork" },
                { title: "🏠 Architecture", desc: "Interior designs and building concepts" },
                { title: "🎮 Game Assets", desc: "Characters, items, and environments" },
                { title: "📱 Marketing Graphics", desc: "Social media and advertising visuals" },
                { title: "📚 Book Covers", desc: "Professional cover art and illustrations" },
                { title: "✨ Abstract Art", desc: "Unique patterns and artistic expressions" },
              ].map((item, index) => (
                <div key={index} className="bg-card/50 rounded-xl p-4 border border-border/50">
                  <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                  <p className="text-sm text-foreground/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-10" aria-labelledby="benefits-section">
            <h2 id="benefits-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              Why Choose PixCraft AI
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "No Design Skills Needed",
                  description: "If you can describe it, you can create it"
                },
                {
                  title: "Unlimited Creativity",
                  description: "Create anything you can imagine, no restrictions"
                },
                {
                  title: "Commercial Rights",
                  description: "Use your creations for any project, free or commercial"
                },
                {
                  title: "High Resolution",
                  description: "Print-ready images up to 4K resolution"
                },
                {
                  title: "Save Time & Money",
                  description: "Replace expensive designers and stock photos"
                },
                {
                  title: "Consistent Quality",
                  description: "Professional results every single time"
                }
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-card/30 border border-border/30">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-foreground">{benefit.title}</h3>
                    <p className="text-sm text-foreground/70">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Use Cases Section */}
          <section className="mb-10" aria-labelledby="use-cases">
            <h2 id="use-cases" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              Perfect For
            </h2>

            <div className="space-y-4">
              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎨 Artists & Designers</h3>
                <p className="text-foreground/70">Generate concept art, mood boards, and visual references in seconds. Accelerate your creative workflow.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📱 Content Creators</h3>
                <p className="text-foreground/70">Create unique visuals for social media, blogs, and videos. Stand out with original imagery.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🛒 E-commerce Businesses</h3>
                <p className="text-foreground/70">Generate product mockups, lifestyle images, and marketing materials without expensive photoshoots.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎮 Game Developers</h3>
                <p className="text-foreground/70">Create characters, environments, items, and UI elements for your games quickly.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">✍️ Authors & Publishers</h3>
                <p className="text-foreground/70">Design book covers, chapter illustrations, and promotional graphics for your stories.</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-10" aria-labelledby="cta-section">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 text-center border border-primary/30">
              <h2 id="cta-section" className="text-2xl font-bold text-foreground mb-3">
                Start Creating Amazing Images
              </h2>
              <p className="text-foreground/80 mb-6 max-w-xl mx-auto">
                Turn your imagination into reality. No design skills required – just describe and create.
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="https://pixcraftai.com/image-gen" target="_blank" rel="noopener noreferrer">
                  <ImageIcon className="h-5 w-5" />
                  Generate Images Free
                </a>
              </Button>
              <p className="text-sm text-foreground/60 mt-4">
                Available at <a href="https://pixcraftai.com/image-gen" className="text-primary hover:underline">pixcraftai.com/image-gen</a>
              </p>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-10" aria-labelledby="faq-section">
            <h2 id="faq-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Clock className="h-6 w-6 text-primary" />
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card/50 rounded-xl p-5 border border-border/50">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-foreground/70">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section className="text-center py-8 border-t border-border/50">
            <p className="text-foreground/80 mb-4">
              Join millions of creators using <strong>PixCraft AI</strong> to bring their ideas to life.
            </p>
            <a 
              href="https://pixcraftai.com/image-gen" 
              className="text-primary hover:underline font-medium"
            >
              Start generating images at pixcraftai.com/image-gen →
            </a>
          </section>
        </article>
      </div>
    </DocsLayout>
  );
};

export default ImageGeneratorPage;
