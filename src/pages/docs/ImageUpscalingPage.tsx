import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ZoomIn, Image, Sparkles, Monitor, Printer, CheckCircle, ArrowRight } from "lucide-react";

const ImageUpscalingPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Image Upscaling - AI Resolution Enhancement | PixCraft AI</title>
        <meta name="description" content="Upscale your images up to 4x resolution with PixCraft AI's intelligent upscaling. Enhance details, improve clarity, and prepare images for print or large displays." />
        <meta name="keywords" content="AI image upscaling, resolution enhancement, upscale images, AI upscaler, image enlargement, 4K upscaling, PixCraft AI" />
        <link rel="canonical" href="https://pixcraftai.com/docs/image-upscaling" />
        <meta property="og:title" content="Image Upscaling - AI Resolution Enhancement" />
        <meta property="og:description" content="Enhance image resolution up to 4x with AI-powered upscaling technology." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <ZoomIn className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Tools & Features</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            AI Image Upscaling: Enhance Resolution Intelligently
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Transform low-resolution images into stunning high-quality visuals with PixCraft AI's 
            advanced upscaling technology. Increase resolution up to 4x while preserving and enhancing details.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80" 
            alt="Before and after comparison showing AI image upscaling quality improvement"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            AI upscaling adds detail and clarity that traditional scaling cannot achieve
          </figcaption>
        </figure>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">What is AI Upscaling?</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            AI upscaling uses deep learning models trained on millions of images to intelligently 
            increase image resolution. Unlike traditional bicubic or bilinear scaling that simply 
            interpolates pixels, AI upscaling actually predicts and adds new detail that wasn't 
            present in the original image.
          </p>

          <div className="bg-muted/30 border border-border rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4">Traditional vs AI Upscaling</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <h4 className="font-medium text-foreground mb-2">❌ Traditional Scaling</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Blurs edges and details</li>
                  <li>• Creates visible pixelation</li>
                  <li>• No new detail added</li>
                  <li>• Artifacts become more visible</li>
                </ul>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                <h4 className="font-medium text-foreground mb-2">✓ AI Upscaling</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Sharpens edges intelligently</li>
                  <li>• Smooth, natural enlargement</li>
                  <li>• Predicts and adds detail</li>
                  <li>• Reduces noise and artifacts</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Upscaling Options</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">2x</div>
                <h3 className="font-semibold text-foreground mb-2">Double Resolution</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Perfect for web images and social media. Fast processing with excellent quality.
                </p>
                <div className="text-xs text-muted-foreground">
                  512×512 → 1024×1024
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="text-4xl font-bold text-primary mb-2">4x</div>
                <h3 className="font-semibold text-foreground mb-2">Quadruple Resolution</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Ideal for printing and large displays. Maximum detail enhancement.
                </p>
                <div className="text-xs text-muted-foreground">
                  512×512 → 2048×2048
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Image className="h-4 w-4 text-primary" />
                  Standard
                </h3>
                <p className="text-muted-foreground text-xs">
                  Balanced mode for general use. Good quality with fast processing.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  Enhanced
                </h3>
                <p className="text-muted-foreground text-xs">
                  Extra detail enhancement for photos. Best for portraits and nature.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-primary" />
                  Anime/Art
                </h3>
                <p className="text-muted-foreground text-xs">
                  Optimized for illustrations, anime, and digital art styles.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">How to Upscale Images</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Upload Your Image</h3>
                <p className="text-muted-foreground text-sm">
                  Go to the Upscaling tool and upload the image you want to enhance. Supports PNG, 
                  JPEG, and WebP formats up to 10MB.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Select Scale Factor</h3>
                <p className="text-muted-foreground text-sm">
                  Choose 2x for moderate enhancement or 4x for maximum resolution increase. Consider 
                  your final use case when deciding.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Choose Enhancement Mode</h3>
                <p className="text-muted-foreground text-sm">
                  Select Standard for general use, Enhanced for photographs, or Anime/Art for 
                  illustrations and digital artwork.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Process & Download</h3>
                <p className="text-muted-foreground text-sm">
                  Click "Upscale" and wait for processing. Preview the result and download your 
                  enhanced image in your preferred format.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Use Cases</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Printer className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Print Production</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Prepare AI-generated images for large format printing, posters, and professional 
                  print materials that require high DPI.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Monitor className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">4K/8K Displays</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Create wallpapers and backgrounds optimized for high-resolution monitors and 
                  large screen displays.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Image className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Photo Restoration</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Enhance old or low-quality photographs by upscaling while adding detail and 
                  reducing noise and compression artifacts.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">AI Art Enhancement</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Upscale AI-generated artwork for commercial use, merchandise, or gallery-quality 
                  prints with enhanced detail.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Best Practices</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Start with Quality</h4>
                <p className="text-muted-foreground text-sm">
                  Begin with the highest quality source image available. AI upscaling enhances 
                  existing detail but can't create detail from severe compression artifacts.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Match Mode to Content</h4>
                <p className="text-muted-foreground text-sm">
                  Use the Anime/Art mode for illustrations and the Enhanced mode for photographs. 
                  Wrong mode selection can produce suboptimal results.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Consider File Size</h4>
                <p className="text-muted-foreground text-sm">
                  4x upscaling increases file size by 16x. Ensure you have adequate storage and 
                  consider compression options for web use.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Chain with Other Tools</h4>
                <p className="text-muted-foreground text-sm">
                  Combine upscaling with other PixCraft tools. Generate at standard resolution, 
                  then upscale the best results for final output.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Technical Specifications</h2>
          
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Input Requirements</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><strong>Formats:</strong> PNG, JPEG, WebP</li>
                  <li><strong>Max File Size:</strong> 10MB</li>
                  <li><strong>Min Resolution:</strong> 64×64 pixels</li>
                  <li><strong>Max Resolution:</strong> 2048×2048 pixels</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">Output Capabilities</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li><strong>Max Output:</strong> 8192×8192 pixels</li>
                  <li><strong>Processing Time:</strong> 5-30 seconds</li>
                  <li><strong>Output Formats:</strong> PNG, JPEG, WebP</li>
                  <li><strong>Color Depth:</strong> 24-bit RGB</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Enhance Your Images Now</h2>
          <p className="text-muted-foreground mb-6">
            Transform your images with AI-powered upscaling for stunning high-resolution results.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              <ZoomIn className="h-5 w-5 mr-2" />
              Start Upscaling
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default ImageUpscalingPage;
