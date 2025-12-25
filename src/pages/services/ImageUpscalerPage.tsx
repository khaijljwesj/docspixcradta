import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Maximize, Sparkles, Zap, Target, Clock, CheckCircle, ZoomIn, Image, Settings, Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";

const ImageUpscalerPage = () => {
  const faqs = [
    {
      question: "What is AI Image Upscaling?",
      answer: "AI Image Upscaling uses artificial intelligence to increase image resolution while adding realistic details. Unlike traditional upscaling that just stretches pixels, AI actually enhances the image."
    },
    {
      question: "How much can I upscale an image?",
      answer: "You can upscale images by 2x, 4x, or even 8x their original size. A 500x500 image can become a crisp 4000x4000 print-ready file."
    },
    {
      question: "Does upscaling work on any image?",
      answer: "Yes! Our AI works on photos, artwork, screenshots, logos, and any other images. Results are best with images that have reasonable starting quality."
    },
    {
      question: "Will the upscaled image look natural?",
      answer: "Absolutely. Our AI adds realistic details, sharpens edges, and enhances textures to create images that look naturally high-resolution, not artificially enlarged."
    },
    {
      question: "What file formats are supported?",
      answer: "We support JPG, PNG, WebP, and most common image formats. Output can be downloaded in your preferred format."
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>AI Image Upscaler - Enhance Resolution Up to 8x | PixCraft AI</title>
        <meta name="description" content="Upscale and enhance images with AI. Increase resolution up to 8x while adding realistic details. Make any image print-ready with PixCraft AI's upscaler." />
        <meta name="keywords" content="AI image upscaler, upscale image, enhance image resolution, image enlarger, AI enhance, photo upscaler" />
        <link rel="canonical" href="https://pixcraftai.com/image-upscaler" />
        <meta property="og:title" content="AI Image Upscaler - Enhance Resolution Up to 8x | PixCraft AI" />
        <meta property="og:description" content="Upscale images up to 8x with AI. Add realistic details and make any image print-ready." />
        <meta property="og:url" content="https://pixcraftai.com/image-upscaler" />
        <meta property="og:type" content="website" />
      </Helmet>

      <StructuredData
        type="Article"
        title="AI Image Upscaler - Enhance Resolution Up to 8x"
        description="Upscale and enhance images with AI. Increase resolution up to 8x while adding realistic details."
        url="https://pixcraftai.com/image-upscaler"
        faqs={faqs}
      />

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Maximize className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">AI Image Upscaler</h1>
                <p className="text-foreground/60">Enhance resolution without losing quality</p>
              </div>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Have a great image that's just too small? <strong>PixCraft AI's Image Upscaler</strong> uses advanced AI to increase resolution up to 8x while adding realistic details – turning small images into stunning, print-ready files.
            </p>

            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=600&fit=crop" 
                alt="AI Image Upscaler enhancing image quality and resolution"
                className="w-full h-64 object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                <span className="text-foreground font-medium">Transform low-res to high-res instantly</span>
              </div>
            </div>
          </header>

          {/* The Problem Section */}
          <section className="mb-10" aria-labelledby="problem-section">
            <h2 id="problem-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-destructive" />
              The Resolution Problem
            </h2>
            
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-6">
              <p className="text-foreground/80 mb-4">
                Low-resolution images limit what you can do with them:
              </p>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Images look pixelated when enlarged or printed</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Old photos and screenshots are too small to use</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Social media compression ruins image quality</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Traditional upscaling just makes blurry images bigger</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Re-shooting or recreating images isn't always possible</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="mb-10" aria-labelledby="solution-section">
            <h2 id="solution-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              The Solution: AI-Powered Upscaling
            </h2>

            <p className="text-foreground/80 mb-6">
              <strong>PixCraft AI</strong> doesn't just stretch pixels – it intelligently analyzes your image and adds realistic details that weren't there before. The result is a genuinely high-resolution image that looks naturally crisp.
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">✨ See the Difference</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">📷 Traditional Upscaling:</p>
                  <p className="text-foreground text-sm">Blurry, pixelated edges. Details are smeared. Obviously enlarged.</p>
                </div>
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">✨ AI Upscaling:</p>
                  <p className="text-foreground text-sm">Sharp edges, enhanced textures, realistic details added. Looks naturally high-res.</p>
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
                  <p className="text-sm text-foreground/70">Drop any image you want to upscale</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Choose Scale</h3>
                  <p className="text-sm text-foreground/70">Select 2x, 4x, or 8x upscaling</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Download HD</h3>
                  <p className="text-sm text-foreground/70">Get your enhanced high-res image</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-10" aria-labelledby="features-section">
            <h2 id="features-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <ZoomIn className="h-6 w-6 text-primary" />
              Powerful Features
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <ZoomIn className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Up to 8x Upscaling</h3>
                  <p className="text-sm text-foreground/70">
                    Massively increase resolution while maintaining or improving quality.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Layers className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Detail Enhancement</h3>
                  <p className="text-sm text-foreground/70">
                    AI adds realistic textures, sharpens edges, and enhances features.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Image className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Works on Any Image</h3>
                  <p className="text-sm text-foreground/70">
                    Photos, artwork, screenshots, logos – upscale anything.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Settings className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Noise Reduction</h3>
                  <p className="text-sm text-foreground/70">
                    Removes compression artifacts and noise while upscaling.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-10" aria-labelledby="benefits-section">
            <h2 id="benefits-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              Why Use AI Upscaling
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "Print Any Image", description: "Turn small files into poster-size prints" },
                { title: "Rescue Old Photos", description: "Breathe new life into low-res memories" },
                { title: "Enhance AI Art", description: "Upscale generated images for professional use" },
                { title: "Fix Compression", description: "Restore quality lost to social media" },
                { title: "Zoom & Crop", description: "Enlarge details without losing clarity" },
                { title: "Professional Results", description: "Get print-ready, publication-quality images" }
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
                <h3 className="font-semibold text-foreground mb-2">📸 Photographers</h3>
                <p className="text-foreground/70">Upscale cropped photos or older images for prints, galleries, and client deliveries.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🛒 E-commerce</h3>
                <p className="text-foreground/70">Enhance product photos for zoom functionality and high-quality listings.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎨 AI Artists</h3>
                <p className="text-foreground/70">Upscale AI-generated artwork to print-ready resolutions for selling or display.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🏠 Real Estate</h3>
                <p className="text-foreground/70">Enhance property photos for listings, brochures, and marketing materials.</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-10" aria-labelledby="cta-section">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 text-center border border-primary/30">
              <h2 id="cta-section" className="text-2xl font-bold text-foreground mb-3">
                Upscale Any Image Today
              </h2>
              <p className="text-foreground/80 mb-6 max-w-xl mx-auto">
                Turn low-resolution images into stunning high-res files. Try it free.
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="https://pixcraftai.com/image-upscaler" target="_blank" rel="noopener noreferrer">
                  <Maximize className="h-5 w-5" />
                  Upscale Images Free
                </a>
              </Button>
              <p className="text-sm text-foreground/60 mt-4">
                Available at <a href="https://pixcraftai.com/image-upscaler" className="text-primary hover:underline">pixcraftai.com/image-upscaler</a>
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
              Make any image print-ready with <strong>PixCraft AI</strong>.
            </p>
            <a 
              href="https://pixcraftai.com/image-upscaler" 
              className="text-primary hover:underline font-medium"
            >
              Start upscaling at pixcraftai.com/image-upscaler →
            </a>
          </section>
        </article>
      </div>
    </DocsLayout>
  );
};

export default ImageUpscalerPage;
