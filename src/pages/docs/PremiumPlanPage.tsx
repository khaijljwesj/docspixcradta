import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, Crown, Image, MessageSquare, Wand2, Eraser, FileText, Video, Volume2, Sparkles, Zap } from "lucide-react";

const PremiumPlanPage = () => {
  const features = [
    { text: "9000 Credits Premium Plan", highlight: false },
    { text: "ChatGPT & Other", highlight: true, badge: "UNLIMITED" },
    { text: "Image Generations", highlight: false },
    { text: "5000 Files Metadata Generation", highlight: false },
    { text: "5000 Files Image to Prompt Generation", highlight: false },
    { text: "Background Remover", highlight: false },
    { text: "1280 FAST Image Generation", highlight: false },
    { text: "450 Image Enhancement", highlight: false },
    { text: "Speech Generation (500 character / 100 credits)", highlight: false },
    { text: "Video Generations (300 credits / video)", highlight: false },
    { text: "AI Humanizer", highlight: true, badge: "UNLIMITED" },
    { text: "AI Prompt Generator", highlight: true, badge: "UNLIMITED" },
    { text: "File Attachment", highlight: true, badge: "UNLIMITED" },
    { text: "Commercial License", highlight: false },
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>Premium Plan $5/Month - 9000 Credits AI Generation | PixCraft AI</title>
        <meta name="description" content="PixCraft AI Premium Plan at $5/month includes 9000 credits, 1280 FAST generations, unlimited ChatGPT access, video creation, and more premium features." />
        <meta name="keywords" content="PixCraft Premium Plan, $5 AI image generator, premium AI art, 9000 credits AI, unlimited ChatGPT" />
        <link rel="canonical" href="https://pixcraftai.com/docs/premium-plan" />
        <meta property="og:title" content="Premium Plan $5/Month - 9000 Credits AI Generation" />
        <meta property="og:description" content="Get 9000 credits, FAST generation, and unlimited AI tools for just $5/month." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Crown className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Plans & Pricing</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Premium Plan: Unleash Your Creativity
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Take your AI creation to the next level with 9,000 monthly credits, 1,280 FAST generations, 
            unlimited ChatGPT access, and premium features - all for just $5/month.
          </p>
        </header>

        <Card className="border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/5 to-transparent mb-12">
          <CardHeader className="text-center pb-4">
            <div className="text-lg font-semibold text-foreground">Premium</div>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-5xl font-bold text-foreground">$5</span>
              <span className="text-muted-foreground">/ Month</span>
            </div>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild size="lg" className="w-full max-w-xs bg-primary hover:bg-primary/90">
              <a href="https://pixcraftai.com/pricing" target="_blank" rel="noopener noreferrer">
                Upgrade Premium
              </a>
            </Button>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Premium Features</h2>
          
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
                <div className="p-2 bg-green-500/10 rounded-full">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <span className="text-foreground flex-1">{feature.text}</span>
                {feature.badge && (
                  <span className="px-2 py-1 bg-purple-500 text-white text-xs font-medium rounded">
                    {feature.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">9000 Credits = Ultimate Flexibility</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <p className="text-muted-foreground mb-4">
              Your monthly 9,000 credits unlock massive creative potential:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-purple-500" />
                  <span className="font-semibold text-foreground">1,280 FAST Images</span>
                </div>
                <p className="text-sm text-muted-foreground">Priority queue generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Image className="h-5 w-5 text-purple-500" />
                  <span className="font-semibold text-foreground">~4,500 Standard Images</span>
                </div>
                <p className="text-sm text-muted-foreground">Regular quality generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Video className="h-5 w-5 text-purple-500" />
                  <span className="font-semibold text-foreground">~30 Videos</span>
                </div>
                <p className="text-sm text-muted-foreground">AI video generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-purple-500" />
                  <span className="font-semibold text-foreground">450 Enhancements</span>
                </div>
                <p className="text-sm text-muted-foreground">Image quality upgrades</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Unlimited Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">ChatGPT & Other AI</h3>
                    <span className="text-xs text-purple-500 font-medium">UNLIMITED</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  Full unlimited access to ChatGPT and other AI assistants integrated into PixCraft. 
                  No limits on conversations or queries.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI Humanizer</h3>
                    <span className="text-xs text-purple-500 font-medium">UNLIMITED</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  Transform AI text to human-like content without any usage restrictions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <Wand2 className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI Prompt Generator</h3>
                    <span className="text-xs text-purple-500 font-medium">UNLIMITED</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  Generate optimized prompts endlessly for your creative projects.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/20 bg-purple-500/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-purple-500/10 rounded-lg">
                    <FileText className="h-5 w-5 text-purple-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">File Attachment</h3>
                    <span className="text-xs text-purple-500 font-medium">UNLIMITED</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  Attach and process unlimited files for your AI workflows.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Perfect For</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🎬</div>
                <h3 className="font-semibold text-foreground mb-2">Video Creators</h3>
                <p className="text-muted-foreground text-sm">
                  Regular video content with AI generation
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🏢</div>
                <h3 className="font-semibold text-foreground mb-2">Agencies</h3>
                <p className="text-muted-foreground text-sm">
                  Client work requiring high volume output
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">📈</div>
                <h3 className="font-semibold text-foreground mb-2">Marketers</h3>
                <p className="text-muted-foreground text-sm">
                  Campaign assets and A/B testing visuals
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Premium vs Basic</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-foreground">Monthly Credits</span>
                <div className="flex gap-8">
                  <span className="text-muted-foreground">Basic: 5,000</span>
                  <span className="text-purple-500 font-medium">Premium: 9,000</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-foreground">FAST Generations</span>
                <div className="flex gap-8">
                  <span className="text-muted-foreground">Basic: Limited</span>
                  <span className="text-purple-500 font-medium">Premium: 1,280</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-foreground">ChatGPT Access</span>
                <div className="flex gap-8">
                  <span className="text-muted-foreground">Basic: Limited</span>
                  <span className="text-purple-500 font-medium">Premium: Unlimited</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-foreground">Price Difference</span>
                <span className="text-purple-500 font-medium">Just $2 more/month</span>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Go Premium Today</h2>
          <p className="text-muted-foreground mb-6">
            Unlock 9,000 credits and unlimited AI features for just $5/month.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com/pricing" target="_blank" rel="noopener noreferrer">
              Upgrade Premium
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default PremiumPlanPage;
