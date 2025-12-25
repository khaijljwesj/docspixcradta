import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CheckCircle, Rocket, Image, MessageSquare, Wand2, Eraser, FileText, Video, Volume2, Sparkles, Zap, Infinity } from "lucide-react";

const ProPlanPage = () => {
  const features = [
    { text: "15000 Credits Pro Plan", highlight: false },
    { text: "ChatGPT & Other", highlight: true, badge: "UNLIMITED" },
    { text: "Image Generations", highlight: true, badge: "UNLIMITED" },
    { text: "Metadata Generation (15000 Fast then Slow)", highlight: true, badge: "UNLIMITED" },
    { text: "Image to Prompt (slow generation)", highlight: true, badge: "UNLIMITED" },
    { text: "Background Remover", highlight: true, badge: "UNLIMITED" },
    { text: "2140 FAST Image Generation", highlight: false },
    { text: "600 Image Enhancement", highlight: false },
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
        <title>Pro Plan $8/Month - 15000 Credits & Unlimited Features | PixCraft AI</title>
        <meta name="description" content="PixCraft AI Pro Plan at $8/month includes 15000 credits, 2140 FAST generations, unlimited image generation, unlimited background removal, and all premium features." />
        <meta name="keywords" content="PixCraft Pro Plan, $8 AI image generator, pro AI art, 15000 credits AI, unlimited AI image generation" />
        <link rel="canonical" href="https://pixcraftai.com/docs/pro-plan" />
        <meta property="og:title" content="Pro Plan $8/Month - 15000 Credits & Unlimited Features" />
        <meta property="og:description" content="Get 15000 credits, UNLIMITED image generation, and all pro features for just $8/month." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Rocket className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Plans & Pricing</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Pro Plan: Maximum Power, No Limits
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            The ultimate PixCraft AI experience. 15,000 monthly credits, 2,140 FAST generations, 
            and unlimited access to almost every feature - all for just $8/month.
          </p>
        </header>

        <Card className="border-2 border-amber-500/30 bg-gradient-to-br from-amber-500/5 to-transparent mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-amber-500 text-white px-4 py-1 text-xs font-bold">
            BEST VALUE
          </div>
          <CardHeader className="text-center pb-4">
            <div className="text-lg font-semibold text-foreground">Pro</div>
            <div className="flex items-baseline justify-center gap-1 mt-2">
              <span className="text-5xl font-bold text-foreground">$8</span>
              <span className="text-muted-foreground">/ Month</span>
            </div>
          </CardHeader>
          <CardContent className="text-center">
            <Button asChild size="lg" className="w-full max-w-xs bg-primary hover:bg-primary/90">
              <a href="https://pixcraftai.com/pricing" target="_blank" rel="noopener noreferrer">
                Upgrade Pro
              </a>
            </Button>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Pro Features - Maximum Everything</h2>
          
          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg">
                <div className="p-2 bg-green-500/10 rounded-full">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                </div>
                <span className="text-foreground flex-1">{feature.text}</span>
                {feature.badge && (
                  <span className="px-2 py-1 bg-amber-500 text-white text-xs font-medium rounded">
                    {feature.badge}
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">15,000 Credits = Unlimited Creativity</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <p className="text-muted-foreground mb-4">
              Your massive monthly 15,000 credits give you industry-leading creative power:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="h-5 w-5 text-amber-500" />
                  <span className="font-semibold text-foreground">2,140 FAST Images</span>
                </div>
                <p className="text-sm text-muted-foreground">Priority queue generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Infinity className="h-5 w-5 text-amber-500" />
                  <span className="font-semibold text-foreground">Unlimited Standard</span>
                </div>
                <p className="text-sm text-muted-foreground">No limits on regular generation</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Video className="h-5 w-5 text-amber-500" />
                  <span className="font-semibold text-foreground">~50 Videos</span>
                </div>
                <p className="text-sm text-muted-foreground">AI video generations</p>
              </div>
              <div className="p-4 bg-card border border-border rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                  <span className="font-semibold text-foreground">600 Enhancements</span>
                </div>
                <p className="text-sm text-muted-foreground">Image quality upgrades</p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Unlimited Everything</h2>
          <p className="text-muted-foreground mb-6">
            Pro Plan unlocks unlimited access to almost every feature. Stop counting credits and 
            start creating without limits.
          </p>
          
          <div className="grid md:grid-cols-3 gap-4">
            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full inline-block mb-4">
                  <Image className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Image Generation</h3>
                <span className="text-xs text-amber-500 font-medium">UNLIMITED</span>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full inline-block mb-4">
                  <Eraser className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Background Removal</h3>
                <span className="text-xs text-amber-500 font-medium">UNLIMITED</span>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full inline-block mb-4">
                  <MessageSquare className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">ChatGPT & AI</h3>
                <span className="text-xs text-amber-500 font-medium">UNLIMITED</span>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full inline-block mb-4">
                  <Sparkles className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Metadata Gen</h3>
                <span className="text-xs text-amber-500 font-medium">UNLIMITED</span>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full inline-block mb-4">
                  <Wand2 className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">AI Prompt Gen</h3>
                <span className="text-xs text-amber-500 font-medium">UNLIMITED</span>
              </CardContent>
            </Card>

            <Card className="border-amber-500/20 bg-amber-500/5">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-amber-500/10 rounded-full inline-block mb-4">
                  <FileText className="h-6 w-6 text-amber-500" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">File Attachment</h3>
                <span className="text-xs text-amber-500 font-medium">UNLIMITED</span>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Perfect For</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🏆</div>
                <h3 className="font-semibold text-foreground mb-2">Power Users</h3>
                <p className="text-muted-foreground text-sm">
                  Heavy daily usage without worrying about limits
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🎨</div>
                <h3 className="font-semibold text-foreground mb-2">Professional Artists</h3>
                <p className="text-muted-foreground text-sm">
                  Client projects requiring massive output
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="text-3xl mb-4">🚀</div>
                <h3 className="font-semibold text-foreground mb-2">Startups & Teams</h3>
                <p className="text-muted-foreground text-sm">
                  Scale your visual content production
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Complete Plan Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-4 text-foreground">Feature</th>
                  <th className="text-center p-4 text-muted-foreground">Free</th>
                  <th className="text-center p-4 text-muted-foreground">Basic</th>
                  <th className="text-center p-4 text-muted-foreground">Premium</th>
                  <th className="text-center p-4 text-amber-500 font-bold">Pro</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Monthly Credits</td>
                  <td className="text-center p-4 text-muted-foreground">25/day</td>
                  <td className="text-center p-4 text-muted-foreground">5,000</td>
                  <td className="text-center p-4 text-muted-foreground">9,000</td>
                  <td className="text-center p-4 text-amber-500 font-medium">15,000</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">FAST Generations</td>
                  <td className="text-center p-4 text-muted-foreground">❌</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-muted-foreground">1,280</td>
                  <td className="text-center p-4 text-amber-500 font-medium">2,140</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Image Generation</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-amber-500 font-medium">Unlimited</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Background Removal</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-muted-foreground">Limited</td>
                  <td className="text-center p-4 text-amber-500 font-medium">Unlimited</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-4 text-foreground">Price</td>
                  <td className="text-center p-4 text-muted-foreground">$0</td>
                  <td className="text-center p-4 text-muted-foreground">$3/mo</td>
                  <td className="text-center p-4 text-muted-foreground">$5/mo</td>
                  <td className="text-center p-4 text-amber-500 font-medium">$8/mo</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Why Pro is the Best Value</h2>
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <span className="font-semibold text-foreground">3x Credits vs Basic:</span>
                  <span className="text-muted-foreground"> 15,000 vs 5,000 credits for less than 3x the price</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <span className="font-semibold text-foreground">Unlimited Core Features:</span>
                  <span className="text-muted-foreground"> No more counting credits for images and BG removal</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <span className="font-semibold text-foreground">Most FAST Generations:</span>
                  <span className="text-muted-foreground"> 2,140 priority queue slots per month</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <span className="font-semibold text-foreground">Best Price Per Credit:</span>
                  <span className="text-muted-foreground"> $0.00053/credit vs $0.0006 on Basic</span>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-amber-500/10 to-amber-500/5 border border-amber-500/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Go Pro Today</h2>
          <p className="text-muted-foreground mb-6">
            Unlock 15,000 credits and unlimited features for the ultimate AI creation experience.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com/pricing" target="_blank" rel="noopener noreferrer">
              Upgrade Pro
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default ProPlanPage;
