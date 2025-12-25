import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, Gift, Zap, Image, MessageSquare, Wand2, Eraser, FileText, Sparkles } from "lucide-react";

const FreePlanPage = () => {
  const features = [
    { icon: <Zap className="h-4 w-4" />, text: "25 FREE Credits Daily" },
    { icon: <FileText className="h-4 w-4" />, text: "Commercial License" },
    { icon: <MessageSquare className="h-4 w-4" />, text: "Access to ChatGPT & Other AI" },
    { icon: <Image className="h-4 w-4" />, text: "Access to Image Generations" },
    { icon: <Sparkles className="h-4 w-4" />, text: "Access to Metadata Generation" },
    { icon: <Wand2 className="h-4 w-4" />, text: "Access to Image to Prompt" },
    { icon: <Eraser className="h-4 w-4" />, text: "Access to Background Remover" },
    { icon: <MessageSquare className="h-4 w-4" />, text: "Access to AI Humanizer" },
    { icon: <Wand2 className="h-4 w-4" />, text: "Access to AI Prompt Generator" },
    { icon: <FileText className="h-4 w-4" />, text: "Access to File Attachment" },
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>Free Plan - Start Creating AI Images for Free | PixCraft AI</title>
        <meta name="description" content="Get started with PixCraft AI's Free Plan. 25 daily credits, commercial license, access to image generation, background removal, AI tools - all completely free forever." />
        <meta name="keywords" content="free AI image generator, free plan PixCraft, free AI art, no cost AI images, free commercial license AI" />
        <link rel="canonical" href="https://pixcraftai.com/docs/free-plan" />
        <meta property="og:title" content="Free Plan - Start Creating AI Images for Free" />
        <meta property="og:description" content="25 daily credits, commercial license, and full access to AI tools - completely free." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Gift className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Plans & Pricing</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Free Plan: Start Creating Today
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            No credit card required. No commitment. Get 25 free credits every day and access to 
            all core AI features to start your creative journey with PixCraft AI.
          </p>
        </header>

        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent mb-12">
          <CardHeader className="text-center pb-4">
            <div className="text-lg font-semibold text-foreground">FREE</div>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-5xl font-bold text-foreground">$0</span>
              <span className="text-muted-foreground">/ Forever</span>
            </div>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild size="lg" className="w-full max-w-xs bg-primary hover:bg-primary/90">
              <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                Get Started Free
              </a>
            </Button>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">What's Included</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
                <div className="p-2 bg-green-500/10 rounded-full">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <span className="text-foreground">{feature.text}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Daily Credits Explained</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <p className="text-muted-foreground mb-4">
              With the Free Plan, you receive <strong className="text-foreground">25 credits every day</strong> that 
              reset at midnight UTC. Here's what you can create with your daily credits:
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>~12 standard image generations</strong> (2 credits each)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>~25 background removals</strong> (1 credit each)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>~25 prompt generations</strong> (1 credit each)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>~8 image-to-image transformations</strong> (3 credits each)
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Perfect For</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🎨</div>
                <h3 className="font-semibold text-foreground mb-2">Hobbyists</h3>
                <p className="text-muted-foreground text-sm">
                  Explore AI art creation without any financial commitment
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">📚</div>
                <h3 className="font-semibold text-foreground mb-2">Students</h3>
                <p className="text-muted-foreground text-sm">
                  Learn AI image generation for projects and assignments
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🔍</div>
                <h3 className="font-semibold text-foreground mb-2">Explorers</h3>
                <p className="text-muted-foreground text-sm">
                  Test PixCraft AI before upgrading to a paid plan
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Commercial License Included</h2>
          <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6">
            <p className="text-foreground mb-4">
              Even on the Free Plan, you get a <strong>full commercial license</strong> for all images 
              you generate. This means you can:
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Use images in commercial projects
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Sell products featuring your AI art
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Use in marketing and advertising
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                No attribution required
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Ready for More?</h2>
          <p className="text-muted-foreground mb-6">
            If you find yourself needing more credits or faster generation speeds, consider upgrading 
            to one of our paid plans:
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-border bg-card hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Basic - $3/mo</h3>
                <p className="text-muted-foreground text-sm">5,000 credits + fast generation</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Premium - $5/mo</h3>
                <p className="text-muted-foreground text-sm">9,000 credits + video generation</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:border-primary/50 transition-colors">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Pro - $8/mo</h3>
                <p className="text-muted-foreground text-sm">15,000 credits + unlimited features</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Start Creating for Free</h2>
          <p className="text-muted-foreground mb-6">
            No credit card required. Get 25 free credits daily and full access to AI tools.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              Get Started Free
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default FreePlanPage;
