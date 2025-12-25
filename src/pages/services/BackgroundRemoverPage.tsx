import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Eraser, Sparkles, Zap, Target, Clock, CheckCircle, Scissors, Image, Layers, Download } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";

const BackgroundRemoverPage = () => {
  const faqs = [
    {
      question: "How does AI background removal work?",
      answer: "Our AI analyzes your image to identify the main subject (person, product, object) and precisely separates it from the background, creating a clean transparent PNG."
    },
    {
      question: "Is the edge quality good?",
      answer: "Yes! Our AI handles complex edges like hair, fur, and intricate details with remarkable precision. Results are clean and professional-looking."
    },
    {
      question: "What can I do after removing the background?",
      answer: "You get a transparent PNG that you can place on any background, use in designs, create product photos, make social media graphics, or composite into other images."
    },
    {
      question: "Does it work on any image?",
      answer: "The AI works best on images with clear subjects like people, products, animals, and objects. It handles most images excellently, even with complex backgrounds."
    },
    {
      question: "Is the result high quality?",
      answer: "Absolutely. The output maintains the original image quality with clean, precise edges. Perfect for professional and commercial use."
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>AI Background Remover - Instant Transparent Backgrounds | PixCraft AI</title>
        <meta name="description" content="Remove backgrounds from images instantly with AI. Get clean, transparent PNGs for product photos, portraits, and designs. Free and easy to use." />
        <meta name="keywords" content="background remover, remove background, transparent background, AI background removal, cutout tool, remove bg" />
        <link rel="canonical" href="https://pixcraftai.com/bg-remover" />
        <meta property="og:title" content="AI Background Remover - Instant Transparent Backgrounds | PixCraft AI" />
        <meta property="og:description" content="Remove image backgrounds in seconds with AI. Get professional transparent PNGs instantly." />
        <meta property="og:url" content="https://pixcraftai.com/bg-remover" />
        <meta property="og:type" content="website" />
      </Helmet>

      <StructuredData
        type="Article"
        title="AI Background Remover - Instant Transparent Backgrounds"
        description="Remove backgrounds from images instantly with AI. Get clean, transparent PNGs for product photos, portraits, and designs."
        url="https://pixcraftai.com/bg-remover"
        faqs={faqs}
      />

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Eraser className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">AI Background Remover</h1>
                <p className="text-foreground/60">Remove backgrounds in one click</p>
              </div>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Need a transparent background? <strong>PixCraft AI's Background Remover</strong> uses advanced AI to instantly remove backgrounds from any image – perfect edges, even with complex subjects like hair and fur.
            </p>

            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200&h=600&fit=crop" 
                alt="AI Background Remover creating clean transparent product images"
                className="w-full h-64 object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                <span className="text-foreground font-medium">Clean cutouts in seconds</span>
              </div>
            </div>
          </header>

          {/* The Problem Section */}
          <section className="mb-10" aria-labelledby="problem-section">
            <h2 id="problem-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-destructive" />
              The Background Removal Struggle
            </h2>
            
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-6">
              <p className="text-foreground/80 mb-4">
                Manually removing backgrounds is one of the most tedious design tasks:
              </p>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Manual masking in Photoshop takes 15-30+ minutes per image</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Complex edges like hair are nearly impossible to do well</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Requires expensive software and advanced skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Results often look choppy or have leftover artifacts</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Processing hundreds of product photos is exhausting</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="mb-10" aria-labelledby="solution-section">
            <h2 id="solution-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              The Solution: AI Background Removal
            </h2>

            <p className="text-foreground/80 mb-6">
              <strong>PixCraft AI</strong> uses computer vision trained on millions of images to identify subjects and remove backgrounds with pixel-perfect precision. Even tricky edges like hair, fur, and transparent objects are handled beautifully.
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">✨ One Click. Perfect Results.</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-background/50 rounded-lg p-4 text-center">
                  <p className="text-2xl mb-2">⬆️</p>
                  <p className="text-sm text-foreground">Upload image</p>
                </div>
                <div className="bg-background/50 rounded-lg p-4 text-center">
                  <p className="text-2xl mb-2">🪄</p>
                  <p className="text-sm text-foreground">AI removes background</p>
                </div>
                <div className="bg-background/50 rounded-lg p-4 text-center">
                  <p className="text-2xl mb-2">⬇️</p>
                  <p className="text-sm text-foreground">Download transparent PNG</p>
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
                  <h3 className="font-semibold text-foreground mb-2">Upload Image</h3>
                  <p className="text-sm text-foreground/70">Drop any photo with a subject to extract</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Automatic Removal</h3>
                  <p className="text-sm text-foreground/70">AI instantly detects and removes the background</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Download PNG</h3>
                  <p className="text-sm text-foreground/70">Get your image with transparent background</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-10" aria-labelledby="features-section">
            <h2 id="features-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Scissors className="h-6 w-6 text-primary" />
              Powerful Features
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Scissors className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Precise Edge Detection</h3>
                  <p className="text-sm text-foreground/70">
                    Handles complex edges like hair, fur, lace, and translucent objects perfectly.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Layers className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Batch Processing</h3>
                  <p className="text-sm text-foreground/70">
                    Remove backgrounds from multiple images at once for product catalogs.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Image className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Replace Background</h3>
                  <p className="text-sm text-foreground/70">
                    Optionally add a new background color or image after removal.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Download className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">High Quality Export</h3>
                  <p className="text-sm text-foreground/70">
                    Download in full resolution PNG with true transparency.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-10" aria-labelledby="benefits-section">
            <h2 id="benefits-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              Why Use AI Background Removal
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "Save Hours of Work", description: "Seconds instead of 30+ minutes per image" },
                { title: "Perfect Every Time", description: "Consistent, professional results" },
                { title: "No Skills Required", description: "Just upload and download" },
                { title: "Handle Complex Edges", description: "Hair, fur, and fine details done right" },
                { title: "Batch Processing", description: "Process entire product catalogs quickly" },
                { title: "Commercial Ready", description: "High-quality output for any use" }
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
                <h3 className="font-semibold text-foreground mb-2">🛒 E-commerce</h3>
                <p className="text-foreground/70">Create clean product photos with white or transparent backgrounds for your online store.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📱 Social Media</h3>
                <p className="text-foreground/70">Make stickers, profile pictures, and creative posts with clean cutouts.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎨 Designers</h3>
                <p className="text-foreground/70">Extract elements for composites, collages, and creative designs quickly.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📸 Photographers</h3>
                <p className="text-foreground/70">Replace backgrounds, create transparent overlays, and prepare images for clients.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🏢 Marketing Teams</h3>
                <p className="text-foreground/70">Quickly prepare images for presentations, ads, and marketing materials.</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-10" aria-labelledby="cta-section">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 text-center border border-primary/30">
              <h2 id="cta-section" className="text-2xl font-bold text-foreground mb-3">
                Remove Backgrounds Instantly
              </h2>
              <p className="text-foreground/80 mb-6 max-w-xl mx-auto">
                Get clean, transparent backgrounds in seconds. No Photoshop skills needed.
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="https://pixcraftai.com/bg-remover" target="_blank" rel="noopener noreferrer">
                  <Eraser className="h-5 w-5" />
                  Remove Background Free
                </a>
              </Button>
              <p className="text-sm text-foreground/60 mt-4">
                Available at <a href="https://pixcraftai.com/bg-remover" className="text-primary hover:underline">pixcraftai.com/bg-remover</a>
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
              Join millions using <strong>PixCraft AI</strong> for instant background removal.
            </p>
            <a 
              href="https://pixcraftai.com/bg-remover" 
              className="text-primary hover:underline font-medium"
            >
              Start removing backgrounds at pixcraftai.com/bg-remover →
            </a>
          </section>
        </article>
      </div>
    </DocsLayout>
  );
};

export default BackgroundRemoverPage;
