import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Image, Sparkles, Zap, Target, Clock, CheckCircle, ArrowRight, FileText, Eye, Layers } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";

const Image2PromptPage = () => {
  const faqs = [
    {
      question: "What is Image to Prompt?",
      answer: "Image to Prompt is an AI-powered tool that analyzes any image and generates a detailed text description (prompt) that can be used to recreate similar images with AI image generators."
    },
    {
      question: "How accurate are the generated prompts?",
      answer: "Our AI analyzes every detail including subjects, colors, lighting, style, composition, and mood to create highly accurate prompts that capture the essence of your uploaded image."
    },
    {
      question: "What image formats are supported?",
      answer: "PixCraft AI's Image to Prompt supports all common image formats including JPG, PNG, WebP, and GIF. Simply upload your image and get instant results."
    },
    {
      question: "Can I use generated prompts with other AI tools?",
      answer: "Absolutely! The prompts work with all major AI image generators including Midjourney, DALL-E, Stable Diffusion, and PixCraft AI's own image generator."
    },
    {
      question: "Is this useful for learning prompt engineering?",
      answer: "Yes! Image to Prompt is an excellent learning tool. By seeing how images translate to prompts, you can understand what makes effective prompts and improve your own skills."
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>Image to Prompt - Reverse Engineer Any Image | PixCraft AI</title>
        <meta name="description" content="Convert any image into a detailed AI prompt. Our Image to Prompt tool analyzes visuals and generates accurate text descriptions for recreating similar artwork." />
        <meta name="keywords" content="image to prompt, reverse prompt, AI image analysis, prompt from image, image description generator, AI art prompts" />
        <link rel="canonical" href="https://pixcraftai.com/image-to-prompt" />
        <meta property="og:title" content="Image to Prompt - Reverse Engineer Any Image | PixCraft AI" />
        <meta property="og:description" content="Upload any image and get a detailed prompt to recreate it. Perfect for learning prompt engineering and understanding AI art." />
        <meta property="og:url" content="https://pixcraftai.com/image-to-prompt" />
        <meta property="og:type" content="website" />
      </Helmet>

      <StructuredData
        type="Article"
        title="Image to Prompt - Reverse Engineer Any Image"
        description="Convert any image into a detailed AI prompt. Analyze visuals and generate accurate text descriptions for recreating similar artwork."
        url="https://pixcraftai.com/image-to-prompt"
        faqs={faqs}
      />

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Image className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Image to Prompt</h1>
                <p className="text-foreground/60">Reverse engineer any image into AI prompts</p>
              </div>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Ever seen an amazing AI-generated image and wondered "How do I create something like that?" With <strong>PixCraft AI's Image to Prompt</strong>, simply upload any image and our AI will reveal the detailed prompt behind it.
            </p>

            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop" 
                alt="Image to Prompt conversion showing visual analysis"
                className="w-full h-64 object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                <span className="text-foreground font-medium">Turn any image into a recreatable prompt</span>
              </div>
            </div>
          </header>

          {/* The Problem Section */}
          <section className="mb-10" aria-labelledby="problem-section">
            <h2 id="problem-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-destructive" />
              The Reverse Engineering Challenge
            </h2>
            
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-6">
              <p className="text-foreground/80 mb-4">
                You've found the perfect image – exactly the style, mood, and composition you want. But how do you describe it to an AI to create something similar?
              </p>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Struggling to identify the artistic style used in an image</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Missing subtle details like lighting and atmosphere in your descriptions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Not knowing the technical terms for visual effects you see</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Wasting time guessing what prompts might work</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Unable to learn from beautiful AI artwork you admire</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="mb-10" aria-labelledby="solution-section">
            <h2 id="solution-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              The Solution: Image to Prompt
            </h2>

            <p className="text-foreground/80 mb-6">
              <strong>Image to Prompt</strong> is like having X-ray vision for AI art. Upload any image – whether it's AI-generated or a photograph – and our advanced AI analyzes every visual element to generate a comprehensive prompt that captures its essence.
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">✨ See the Magic in Action</h3>
              <div className="space-y-4">
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">📷 You upload:</p>
                  <p className="text-foreground">A beautiful sunset beach photograph</p>
                </div>
                <div className="flex justify-center">
                  <ArrowRight className="h-6 w-6 text-primary" />
                </div>
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">📝 AI generates:</p>
                  <p className="text-foreground text-sm">"A serene tropical beach at golden hour sunset, palm trees silhouetted against vibrant orange and pink sky, gentle waves lapping on white sand shore, sun reflecting on calm ocean water, warm color palette, peaceful atmosphere, professional landscape photography, soft natural lighting, high resolution, dreamy aesthetic"</p>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mb-10" aria-labelledby="how-it-works">
            <h2 id="how-it-works" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              How Image to Prompt Works
            </h2>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">1</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Upload Your Image</h3>
                  <p className="text-sm text-foreground/70">Drop any image – AI art, photos, illustrations, or screenshots</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">AI Analysis</h3>
                  <p className="text-sm text-foreground/70">Our AI examines subjects, style, lighting, colors, and composition</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Get Your Prompt</h3>
                  <p className="text-sm text-foreground/70">Receive a detailed, ready-to-use prompt for AI image generation</p>
                </CardContent>
              </Card>
            </div>

            <div className="relative rounded-2xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1561998338-13ad7883b20f?w=1200&h=500&fit=crop" 
                alt="AI analyzing image elements and generating prompt"
                className="w-full h-56 object-cover"
                loading="lazy"
              />
            </div>
          </section>

          {/* What AI Detects Section */}
          <section className="mb-10" aria-labelledby="detection-section">
            <h2 id="detection-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Eye className="h-6 w-6 text-primary" />
              What Our AI Detects
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Layers className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Subjects & Objects</h3>
                  <p className="text-sm text-foreground/70">
                    Identifies all elements in the image – people, animals, objects, scenery, and their relationships.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Sparkles className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Artistic Style</h3>
                  <p className="text-sm text-foreground/70">
                    Recognizes art styles like photorealism, anime, oil painting, digital art, watercolor, and more.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Zap className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Lighting & Mood</h3>
                  <p className="text-sm text-foreground/70">
                    Captures lighting conditions, time of day, atmosphere, and emotional tone of the image.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <FileText className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Technical Details</h3>
                  <p className="text-sm text-foreground/70">
                    Adds camera settings, render quality, resolution hints, and other technical parameters.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-10" aria-labelledby="benefits-section">
            <h2 id="benefits-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              Why You'll Love Image to Prompt
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                {
                  title: "Learn Prompt Engineering",
                  description: "Study how images translate to text to master the art of prompting"
                },
                {
                  title: "Recreate Favorite Styles",
                  description: "Capture the essence of images you love and create similar artwork"
                },
                {
                  title: "Build Prompt Libraries",
                  description: "Convert inspiration images into reusable prompt collections"
                },
                {
                  title: "Save Time & Credits",
                  description: "Skip trial and error with ready-made accurate prompts"
                },
                {
                  title: "Discover New Vocabulary",
                  description: "Learn artistic terms and keywords you never knew existed"
                },
                {
                  title: "Cross-Platform Compatible",
                  description: "Use generated prompts with any AI image generator"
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
              Perfect Use Cases
            </h2>

            <div className="space-y-4">
              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎓 Learning & Education</h3>
                <p className="text-foreground/70">Understand how professional AI artists craft their prompts by reverse-engineering their work. It's the fastest way to learn prompt engineering.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎨 Style Matching</h3>
                <p className="text-foreground/70">Have a reference image with the perfect style? Extract its prompt DNA and apply it to your own creative concepts.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📸 Photo to AI Art</h3>
                <p className="text-foreground/70">Upload photographs to get prompts that describe them, then modify the prompts to create AI variations with different styles.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📋 Content Documentation</h3>
                <p className="text-foreground/70">Generate detailed descriptions of images for alt text, captions, or content management systems.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🔄 Prompt Iteration</h3>
                <p className="text-foreground/70">Generate an image, extract its prompt, refine it, and regenerate for better results in each iteration.</p>
              </div>
            </div>
          </section>

          {/* Comparison Section */}
          <section className="mb-10" aria-labelledby="comparison">
            <h2 id="comparison" className="text-2xl font-semibold text-foreground mb-6">
              Manual Description vs AI Analysis
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left p-4 text-foreground font-semibold">Aspect</th>
                    <th className="text-left p-4 text-foreground font-semibold">Manual Description</th>
                    <th className="text-left p-4 text-foreground font-semibold">Image to Prompt</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="p-4 text-foreground/80">Time required</td>
                    <td className="p-4 text-foreground/60">5-10 minutes thinking</td>
                    <td className="p-4 text-primary">Instant (seconds)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 text-foreground/80">Style accuracy</td>
                    <td className="p-4 text-foreground/60">Often misses nuances</td>
                    <td className="p-4 text-primary">Precise identification</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 text-foreground/80">Technical terms</td>
                    <td className="p-4 text-foreground/60">Limited vocabulary</td>
                    <td className="p-4 text-primary">Professional terminology</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 text-foreground/80">Detail coverage</td>
                    <td className="p-4 text-foreground/60">Misses subtle elements</td>
                    <td className="p-4 text-primary">Comprehensive analysis</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="p-4 text-foreground/80">Consistency</td>
                    <td className="p-4 text-foreground/60">Varies by skill level</td>
                    <td className="p-4 text-primary">Reliably thorough</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-10" aria-labelledby="cta-section">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 text-center border border-primary/30">
              <h2 id="cta-section" className="text-2xl font-bold text-foreground mb-3">
                Decode Any Image Today
              </h2>
              <p className="text-foreground/80 mb-6 max-w-xl mx-auto">
                Stop guessing what prompts create amazing images. Upload any image and let our AI reveal its secrets.
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="https://pixcraftai.com/image-to-prompt" target="_blank" rel="noopener noreferrer">
                  <Image className="h-5 w-5" />
                  Try Image to Prompt Free
                </a>
              </Button>
              <p className="text-sm text-foreground/60 mt-4">
                Available at <a href="https://pixcraftai.com/image-to-prompt" className="text-primary hover:underline">pixcraftai.com/image-to-prompt</a>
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
              Unlock the secrets behind any image with <strong>PixCraft AI</strong>.
            </p>
            <a 
              href="https://pixcraftai.com/image-to-prompt" 
              className="text-primary hover:underline font-medium"
            >
              Start reverse engineering images at pixcraftai.com/image-to-prompt →
            </a>
          </section>
        </article>
      </div>
    </DocsLayout>
  );
};

export default Image2PromptPage;
