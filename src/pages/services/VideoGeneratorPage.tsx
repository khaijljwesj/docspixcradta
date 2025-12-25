import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Video, Sparkles, Zap, Target, Clock, CheckCircle, Play, Film, Clapperboard, MonitorPlay } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";

const VideoGeneratorPage = () => {
  const faqs = [
    {
      question: "What is an AI Video Generator?",
      answer: "An AI Video Generator creates videos from text descriptions or images. Simply describe your scene or upload an image, and our AI transforms it into dynamic video content."
    },
    {
      question: "What types of videos can I create?",
      answer: "You can create animated scenes, product showcases, social media content, explainer videos, artistic animations, and more. Both realistic and stylized videos are supported."
    },
    {
      question: "How long can the generated videos be?",
      answer: "Currently, our AI generates video clips ranging from 3 to 10 seconds. These clips can be combined to create longer content for your projects."
    },
    {
      question: "Can I generate videos from my own images?",
      answer: "Yes! Our image-to-video feature lets you upload any image and animate it with AI. Great for bringing still photos and artwork to life."
    },
    {
      question: "What resolution are the generated videos?",
      answer: "Videos are generated in HD quality (up to 1080p) and can be downloaded in various formats suitable for social media, websites, and professional use."
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>AI Video Generator - Create Videos from Text & Images | PixCraft AI</title>
        <meta name="description" content="Generate stunning AI videos from text prompts or images. Create animated content, product videos, and social media clips with PixCraft AI's video generator." />
        <meta name="keywords" content="AI video generator, text to video, image to video, AI animation, video creation, AI video maker" />
        <link rel="canonical" href="https://pixcraftai.com/video-generation" />
        <meta property="og:title" content="AI Video Generator - Create Videos from Text & Images | PixCraft AI" />
        <meta property="og:description" content="Transform text and images into stunning videos. Create animated content instantly with AI." />
        <meta property="og:url" content="https://pixcraftai.com/video-generation" />
        <meta property="og:type" content="website" />
      </Helmet>

      <StructuredData
        type="Article"
        title="AI Video Generator - Create Videos from Text & Images"
        description="Generate stunning AI videos from text prompts or images. Create animated content, product videos, and social media clips."
        url="https://pixcraftai.com/video-generation"
        faqs={faqs}
      />

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Video className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">AI Video Generator</h1>
                <p className="text-foreground/60">Bring your ideas to life with AI-powered video</p>
              </div>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Video content is king, but creating it is hard. <strong>PixCraft AI's Video Generator</strong> transforms your text descriptions and images into stunning, dynamic videos in seconds – no video editing skills required.
            </p>

            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1200&h=600&fit=crop" 
                alt="AI Video Generator creating dynamic video content"
                className="w-full h-64 object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                <span className="text-foreground font-medium">Transform ideas into captivating videos</span>
              </div>
            </div>
          </header>

          {/* The Problem Section */}
          <section className="mb-10" aria-labelledby="problem-section">
            <h2 id="problem-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-destructive" />
              The Video Creation Challenge
            </h2>
            
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-6">
              <p className="text-foreground/80 mb-4">
                Everyone knows video performs better, but creating it is a massive undertaking:
              </p>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Video production requires expensive equipment and software</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Learning video editing takes months or years</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Hiring videographers and editors is costly</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Creating animations from scratch is time-consuming</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Static images don't capture audience attention</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="mb-10" aria-labelledby="solution-section">
            <h2 id="solution-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              The Solution: AI Video Generation
            </h2>

            <p className="text-foreground/80 mb-6">
              <strong>PixCraft AI</strong> makes video creation accessible to everyone. Describe your vision in text or upload an image, and watch as our AI generates smooth, captivating video content instantly.
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">✨ Two Ways to Create</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">📝 Text to Video:</p>
                  <p className="text-foreground text-sm">"Ocean waves gently crashing on a sandy beach at sunset, golden light reflecting on the water"</p>
                </div>
                <div className="bg-background/50 rounded-lg p-4">
                  <p className="text-sm text-foreground/60 mb-2">🖼️ Image to Video:</p>
                  <p className="text-foreground text-sm">Upload any image and watch it come alive with natural motion and animation</p>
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
                  <h3 className="font-semibold text-foreground mb-2">Describe or Upload</h3>
                  <p className="text-sm text-foreground/70">Enter a text prompt or upload an image to animate</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">AI Generation</h3>
                  <p className="text-sm text-foreground/70">Our AI creates fluid motion and dynamic scenes</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Download & Share</h3>
                  <p className="text-sm text-foreground/70">Get HD video ready for any platform</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-10" aria-labelledby="features-section">
            <h2 id="features-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Film className="h-6 w-6 text-primary" />
              Powerful Features
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Play className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Text to Video</h3>
                  <p className="text-sm text-foreground/70">
                    Describe any scene and watch it come to life as a dynamic video clip.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Clapperboard className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Image to Video</h3>
                  <p className="text-sm text-foreground/70">
                    Animate any still image with natural motion, camera movements, and effects.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <MonitorPlay className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Multiple Styles</h3>
                  <p className="text-sm text-foreground/70">
                    Create realistic, cinematic, animated, or artistic video styles.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Zap className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">HD Quality</h3>
                  <p className="text-sm text-foreground/70">
                    Generate high-definition videos suitable for professional use.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-10" aria-labelledby="benefits-section">
            <h2 id="benefits-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              Why Choose AI Video Generation
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "No Equipment Needed", description: "Create videos without cameras or studios" },
                { title: "Instant Results", description: "Generate videos in seconds, not days" },
                { title: "Cost Effective", description: "Save thousands on video production" },
                { title: "Unlimited Creativity", description: "Create any scene you can imagine" },
                { title: "Social Media Ready", description: "Perfect for TikTok, Instagram, YouTube" },
                { title: "Bring Art to Life", description: "Animate illustrations and AI images" }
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
                <h3 className="font-semibold text-foreground mb-2">📱 Social Media Creators</h3>
                <p className="text-foreground/70">Create eye-catching video content for TikTok, Reels, and Stories that stops the scroll.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🛒 E-commerce Businesses</h3>
                <p className="text-foreground/70">Transform product photos into dynamic video ads that boost engagement and conversions.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎨 Artists & Designers</h3>
                <p className="text-foreground/70">Bring your artwork to life with animation and motion effects.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📢 Marketers</h3>
                <p className="text-foreground/70">Create promotional videos and ads without expensive production budgets.</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-10" aria-labelledby="cta-section">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 text-center border border-primary/30">
              <h2 id="cta-section" className="text-2xl font-bold text-foreground mb-3">
                Start Creating Videos Today
              </h2>
              <p className="text-foreground/80 mb-6 max-w-xl mx-auto">
                Transform your ideas into captivating video content. No editing skills required.
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="https://pixcraftai.com/video-generation" target="_blank" rel="noopener noreferrer">
                  <Video className="h-5 w-5" />
                  Generate Videos Free
                </a>
              </Button>
              <p className="text-sm text-foreground/60 mt-4">
                Available at <a href="https://pixcraftai.com/video-generation" className="text-primary hover:underline">pixcraftai.com/video-generation</a>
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
              Join creators using <strong>PixCraft AI</strong> to make stunning video content.
            </p>
            <a 
              href="https://pixcraftai.com/video-generation" 
              className="text-primary hover:underline font-medium"
            >
              Start generating videos at pixcraftai.com/video-generation →
            </a>
          </section>
        </article>
      </div>
    </DocsLayout>
  );
};

export default VideoGeneratorPage;
