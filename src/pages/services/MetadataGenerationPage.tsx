import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { FileText, CheckCircle, Zap, Search, Clock, Target, TrendingUp, AlertTriangle, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const MetadataGenerationPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>AI Metadata Generation Tool - Auto Generate Image Metadata | PixCraft AI</title>
        <meta name="description" content="Struggling with image SEO? Our AI Metadata Generator creates optimized titles, descriptions, alt text & tags instantly. Save hours of manual work. Try free at pixcraftai.com/metadata" />
        <meta name="keywords" content="metadata generator, image metadata, SEO metadata, alt text generator, image tags, AI metadata, automatic metadata" />
        <link rel="canonical" href="https://pixcraftai.com/metadata" />
      </Helmet>

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">AI Metadata Generation</h1>
              <p className="text-foreground/60">Transform your image SEO in seconds, not hours</p>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative rounded-2xl overflow-hidden mb-8 bg-gradient-to-br from-primary/20 via-primary/10 to-transparent p-8">
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/20 mb-4">
                  <Sparkles className="h-10 w-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">Smart Metadata in One Click</h2>
                <p className="text-foreground/70 max-w-md">Upload your image and let AI do the heavy lifting</p>
              </div>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            {/* Introduction */}
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Ever spent hours manually writing metadata for hundreds of images? We know the struggle. 
              That is exactly why we built the <strong>PixCraft AI Metadata Generator</strong> — a smart tool 
              that automatically creates SEO-optimized titles, descriptions, alt text, and tags for your 
              images in just seconds. No more guesswork, no more tedious copy-pasting.
            </p>

            {/* The Problem Section */}
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="h-6 w-6 text-yellow-500" />
                <h2 className="text-2xl font-semibold text-foreground m-0">The Problem You Are Facing</h2>
              </div>
              
              <Card className="bg-muted/30 border-border mb-6">
                <CardContent className="p-6">
                  <p className="text-foreground/80 mb-4">
                    If you are a content creator, blogger, e-commerce seller, or digital marketer, you have 
                    probably experienced these frustrations:
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-destructive mt-1">✗</span>
                      <span className="text-foreground/70">Spending 5-10 minutes per image writing proper metadata</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-destructive mt-1">✗</span>
                      <span className="text-foreground/70">Your images are not ranking on Google Image Search</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-destructive mt-1">✗</span>
                      <span className="text-foreground/70">Accessibility issues because alt text is missing or generic</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-destructive mt-1">✗</span>
                      <span className="text-foreground/70">Inconsistent tagging making your image library a mess</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-destructive mt-1">✗</span>
                      <span className="text-foreground/70">No idea which keywords to use for better visibility</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <p className="text-foreground/80">
                Sound familiar? You are not alone. Thousands of creators face these exact challenges every day. 
                But here is the good news — there is a better way.
              </p>
            </section>

            {/* The Solution Section */}
            <section className="mb-10">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-semibold text-foreground m-0">The Solution: AI-Powered Metadata</h2>
              </div>

              <p className="text-foreground/80 mb-6">
                Our <strong>AI Metadata Generator</strong> at <a href="https://pixcraftai.com/metadata" className="text-primary hover:underline font-medium">pixcraftai.com/metadata</a> analyzes 
                your images using advanced computer vision and natural language processing to generate:
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <Card className="bg-muted/20 border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Search className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground m-0">SEO Titles</h3>
                    </div>
                    <p className="text-sm text-foreground/70 m-0">
                      Keyword-rich titles that help your images rank higher in search results
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-muted/20 border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <FileText className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground m-0">Descriptions</h3>
                    </div>
                    <p className="text-sm text-foreground/70 m-0">
                      Detailed, natural descriptions perfect for captions and context
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-muted/20 border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Target className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground m-0">Alt Text</h3>
                    </div>
                    <p className="text-sm text-foreground/70 m-0">
                      Accessibility-friendly alt text that describes images for screen readers
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-muted/20 border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <TrendingUp className="h-5 w-5 text-primary" />
                      </div>
                      <h3 className="font-semibold text-foreground m-0">Smart Tags</h3>
                    </div>
                    <p className="text-sm text-foreground/70 m-0">
                      Relevant keywords and tags for better organization and discoverability
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* How It Works */}
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-foreground mb-6">How It Works</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 border border-border">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Upload Your Image</h3>
                    <p className="text-foreground/70 m-0">
                      Simply drag and drop or select any image from your device. We support JPG, PNG, WebP, and more.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 border border-border">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">AI Analyzes Your Image</h3>
                    <p className="text-foreground/70 m-0">
                      Our advanced AI scans colors, objects, scenes, text, and context to understand your image completely.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 border border-border">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    3
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Get Instant Metadata</h3>
                    <p className="text-foreground/70 m-0">
                      Within seconds, receive complete metadata including title, description, alt text, and relevant tags.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/20 border border-border">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold">
                    4
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Copy, Edit & Use</h3>
                    <p className="text-foreground/70 m-0">
                      Copy the generated metadata with one click, or customize it to match your brand voice perfectly.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Benefits Section */}
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Why Creators Love Our Tool</h2>

              <div className="grid gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Save 10+ Hours Every Week</h3>
                    <p className="text-foreground/70 m-0">
                      What used to take 5 minutes per image now takes 5 seconds. Process hundreds of images in the time it took to do ten.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Boost Your Image SEO</h3>
                    <p className="text-foreground/70 m-0">
                      Properly optimized metadata helps your images appear in Google Image Search, driving more organic traffic to your content.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Improve Accessibility</h3>
                    <p className="text-foreground/70 m-0">
                      Generated alt text makes your content accessible to visually impaired users and complies with WCAG guidelines.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Consistent Quality</h3>
                    <p className="text-foreground/70 m-0">
                      AI ensures every image gets the same high-quality treatment, maintaining consistency across your entire library.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">Multi-Language Support</h3>
                    <p className="text-foreground/70 m-0">
                      Generate metadata in multiple languages to reach global audiences and improve international SEO.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Use Cases */}
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Perfect For</h2>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-border">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-2">🛒</div>
                    <h3 className="font-semibold text-foreground mb-1">E-commerce Sellers</h3>
                    <p className="text-sm text-foreground/70 m-0">
                      Optimize product images for better visibility and sales
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-border">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-2">✍️</div>
                    <h3 className="font-semibold text-foreground mb-1">Bloggers & Writers</h3>
                    <p className="text-sm text-foreground/70 m-0">
                      Enhance blog post images for better search rankings
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-border">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-2">📱</div>
                    <h3 className="font-semibold text-foreground mb-1">Social Media Managers</h3>
                    <p className="text-sm text-foreground/70 m-0">
                      Quick captions and hashtags for social posts
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-border">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-2">📸</div>
                    <h3 className="font-semibold text-foreground mb-1">Photographers</h3>
                    <p className="text-sm text-foreground/70 m-0">
                      Organize and tag your photo library efficiently
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-border">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-2">🎨</div>
                    <h3 className="font-semibold text-foreground mb-1">Digital Artists</h3>
                    <p className="text-sm text-foreground/70 m-0">
                      Get your artwork discovered on platforms like DeviantArt
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-primary/10 to-transparent border-border">
                  <CardContent className="p-5 text-center">
                    <div className="text-3xl mb-2">🏢</div>
                    <h3 className="font-semibold text-foreground mb-1">Marketing Teams</h3>
                    <p className="text-sm text-foreground/70 m-0">
                      Streamline asset management and brand consistency
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Comparison Section */}
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Manual vs AI Metadata: The Difference</h2>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 text-foreground font-semibold">Aspect</th>
                      <th className="text-left p-4 text-foreground font-semibold">Manual Writing</th>
                      <th className="text-left p-4 text-foreground font-semibold">PixCraft AI</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border/50">
                      <td className="p-4 text-foreground/80">Time per image</td>
                      <td className="p-4 text-foreground/60">5-10 minutes</td>
                      <td className="p-4 text-primary font-medium">5 seconds</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-4 text-foreground/80">Consistency</td>
                      <td className="p-4 text-foreground/60">Varies by mood/fatigue</td>
                      <td className="p-4 text-primary font-medium">Always consistent</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-4 text-foreground/80">Keyword optimization</td>
                      <td className="p-4 text-foreground/60">Requires SEO knowledge</td>
                      <td className="p-4 text-primary font-medium">Built-in SEO best practices</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="p-4 text-foreground/80">Scalability</td>
                      <td className="p-4 text-foreground/60">Limited by time</td>
                      <td className="p-4 text-primary font-medium">Unlimited</td>
                    </tr>
                    <tr>
                      <td className="p-4 text-foreground/80">Cost</td>
                      <td className="p-4 text-foreground/60">Your valuable time</td>
                      <td className="p-4 text-primary font-medium">Free to start</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            {/* FAQ Section */}
            <section className="mb-10">
              <h2 className="text-2xl font-semibold text-foreground mb-6">Frequently Asked Questions</h2>

              <div className="space-y-4">
                <Card className="bg-muted/20 border-border">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground mb-2">Is the AI metadata accurate?</h3>
                    <p className="text-foreground/70 m-0">
                      Yes! Our AI uses state-of-the-art computer vision trained on millions of images. It accurately identifies objects, scenes, colors, and context with over 95% accuracy.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-muted/20 border-border">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground mb-2">Can I edit the generated metadata?</h3>
                    <p className="text-foreground/70 m-0">
                      Absolutely! The AI gives you a solid starting point, and you can customize everything to match your brand voice or specific requirements.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-muted/20 border-border">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground mb-2">What image formats are supported?</h3>
                    <p className="text-foreground/70 m-0">
                      We support all popular formats including JPG, PNG, WebP, GIF, BMP, and TIFF. Upload images up to 20MB in size.
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-muted/20 border-border">
                  <CardContent className="p-5">
                    <h3 className="font-semibold text-foreground mb-2">Is my data private?</h3>
                    <p className="text-foreground/70 m-0">
                      Your privacy is our priority. Images are processed securely and are never stored or used for training. We delete all uploads after processing.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* CTA Section */}
            <section className="mb-6">
              <Card className="bg-gradient-to-r from-primary/20 via-primary/10 to-transparent border-primary/30">
                <CardContent className="p-8 text-center">
                  <h2 className="text-2xl font-bold text-foreground mb-3">Ready to Save Hours on Image Metadata?</h2>
                  <p className="text-foreground/70 mb-6 max-w-xl mx-auto">
                    Join thousands of creators who have already streamlined their workflow with PixCraft AI. 
                    Start generating metadata for free today.
                  </p>
                  <Button 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-8 py-6 text-lg"
                    onClick={() => window.open("https://pixcraftai.com/metadata", "_blank")}
                  >
                    Try Metadata Generator Free
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <p className="text-sm text-foreground/50 mt-4">
                    No signup required • Free tier available • Instant results
                  </p>
                </CardContent>
              </Card>
            </section>

            {/* Footer Note */}
            <p className="text-sm text-foreground/50 text-center">
              Visit <a href="https://pixcraftai.com/metadata" className="text-primary hover:underline">pixcraftai.com/metadata</a> to 
              start generating AI-powered metadata for your images today.
            </p>
          </div>
        </article>
      </div>
    </DocsLayout>
  );
};

export default MetadataGenerationPage;
