import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, Zap, Image, MessageSquare, Wand2, Eraser, FileText, Sparkles, Video, Volume2 } from "lucide-react";

const BasicPlanPage = () => {
  const features = [
    { text: "5000 Credits Basic Plan", highlight: false },
    { text: "Commercial License", highlight: false },
    { text: "ChatGPT & Other AI", highlight: false },
    { text: "Image Generations", highlight: false },
    { text: "Metadata Generation (5000 Fast then Slow)", highlight: false },
    { text: "Image to Prompt (slow generation)", highlight: false },
    { text: "Background Remover", highlight: false },
    { text: "Fast Image Generation", highlight: false },
    { text: "Fast Image Enhancement", highlight: false },
    { text: "Speech Generation (500 character / 100 credits)", highlight: false },
    { text: "Video Generations (300 credits / video)", highlight: false },
    { text: "AI Humanizer", highlight: true, badge: "UNLIMITED" },
    { text: "AI Prompt Generator", highlight: true, badge: "UNLIMITED" },
    { text: "File Attachment", highlight: false },
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>Basic Plan $3/Month - 5000 Credits AI Image Generation | PixCraft AI</title>
        <meta name="description" content="PixCraft AI Basic Plan at $3/month includes 5000 credits, fast image generation, video creation, speech synthesis, and unlimited AI Humanizer access." />
        <meta name="keywords" content="PixCraft Basic Plan, $3 AI image generator, cheap AI art, affordable AI images, 5000 credits AI" />
        <link rel="canonical" href="https://pixcraftai.com/docs/basic-plan" />
        <meta property="og:title" content="Basic Plan $3/Month - 5000 Credits AI Image Generation" />
        <meta property="og:description" content="Get 5000 credits, fast generation, and unlimited AI tools for just $3/month." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Zap className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Plans & Pricing</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Basic Plan: Affordable Power
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Get serious about AI creation with 5,000 monthly credits, fast generation speeds, 
            and access to video and speech synthesis - all for just $3/month.
          </p>
        </header>

        <Card className="border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-transparent mb-12">
          <CardHeader className="text-center pb-4">
            <div className="text-lg font-semibold text-foreground">Basic</div>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-5xl font-bold text-foreground">$3</span>
              <span className="text-muted-foreground">/ Month</span>
            </div>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild size="lg" className="w-full max-w-xs bg-primary hover:bg-primary/90">
              <a href="https://pixcraftai.com/pricing" target="_blank" rel="noopener noreferrer">
                Upgrade to Basic
              </a>
            </Button>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Everything Included</h2>
          
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
                <div className="p-2 bg-green-500/10 rounded-full">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <span className="text-foreground flex-1">{feature.text}</span>
                {feature.badge && (
                  <span className="px-2 py-1 bg-blue-500 text-white text-xs font-medium rounded">
                    {feature.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">5000 Credits = Massive Creative Power</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <p className="text-muted-foreground mb-4">
              Your monthly 5,000 credits give you incredible creative flexibility:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Image className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">~2,500 Images</span>
                </div>
                <p className="text-sm text-muted-foreground">Standard quality generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Eraser className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">~5,000 BG Removals</span>
                </div>
                <p className="text-sm text-muted-foreground">Background removal operations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Video className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">~16 Videos</span>
                </div>
                <p className="text-sm text-muted-foreground">AI video generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Volume2 className="h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">~50 Speech Clips</span>
                </div>
                <p className="text-sm text-muted-foreground">Text-to-speech generations</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Unlimited Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-blue-500/20 bg-blue-500/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <MessageSquare className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI Humanizer</h3>
                    <span className="text-xs text-blue-500 font-medium">UNLIMITED</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  Transform AI-generated text to sound more natural and human-written. 
                  No credit limits on this feature.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/20 bg-blue-500/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-500/10 rounded-lg">
                    <Wand2 className="h-5 w-5 text-blue-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">AI Prompt Generator</h3>
                    <span className="text-xs text-blue-500 font-medium">UNLIMITED</span>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm">
                  Generate creative, optimized prompts for your image generations. 
                  Use as many times as you need.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Fast Generation Speeds</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Priority Queue Access</h3>
                <p className="text-muted-foreground text-sm">
                  Basic Plan subscribers get access to fast image generation and enhancement. 
                  Your creations are processed with priority, reducing wait times compared to 
                  free tier users during peak hours.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Perfect For</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🎨</div>
                <h3 className="font-semibold text-foreground mb-2">Content Creators</h3>
                <p className="text-muted-foreground text-sm">
                  Regular content needs without breaking the bank
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">📱</div>
                <h3 className="font-semibold text-foreground mb-2">Social Media</h3>
                <p className="text-muted-foreground text-sm">
                  Daily posts and engaging visual content
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">💼</div>
                <h3 className="font-semibold text-foreground mb-2">Small Business</h3>
                <p className="text-muted-foreground text-sm">
                  Marketing materials on a budget
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Compare Plans</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-foreground">Feature</th>
                  <th className="text-center p-4 text-muted-foreground">Free</th>
                  <th className="text-center p-4 text-primary font-bold">Basic</th>
                  <th className="text-center p-4 text-muted-foreground">Premium</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Monthly Credits</td>
                  <td className="text-center p-4 text-muted-foreground">25/day</td>
                  <td className="text-center p-4 text-primary font-medium">5,000</td>
                  <td className="text-center p-4 text-muted-foreground">9,000</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Fast Generation</td>
                  <td className="text-center p-4 text-muted-foreground">❌</td>
                  <td className="text-center p-4 text-primary">✅</td>
                  <td className="text-center p-4 text-muted-foreground">✅</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Video Generation</td>
                  <td className="text-center p-4 text-muted-foreground">❌</td>
                  <td className="text-center p-4 text-primary">✅</td>
                  <td className="text-center p-4 text-muted-foreground">✅</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Price</td>
                  <td className="text-center p-4 text-muted-foreground">$0</td>
                  <td className="text-center p-4 text-primary font-medium">$3/mo</td>
                  <td className="text-center p-4 text-muted-foreground">$5/mo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-blue-500/10 to-blue-500/5 border border-blue-500/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Upgrade to Basic Today</h2>
          <p className="text-muted-foreground mb-6">
            Get 5,000 credits and unlock fast generation for just $3/month.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com/pricing" target="_blank" rel="noopener noreferrer">
              Upgrade Now
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default BasicPlanPage;
