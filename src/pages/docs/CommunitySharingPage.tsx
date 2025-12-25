import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Share2, Users, Heart, MessageCircle, Trophy, Shield, Globe, Star, CheckCircle } from "lucide-react";

const CommunitySharingPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Community Sharing - Share AI Art & Get Inspired | PixCraft AI</title>
        <meta name="description" content="Join the PixCraft AI community to share your AI-generated artwork, discover inspiring creations, learn from prompts, and connect with fellow AI artists." />
        <meta name="keywords" content="AI art community, share AI images, AI art gallery, PixCraft community, AI artist network, prompt sharing, creative community" />
        <link rel="canonical" href="https://pixcraftai.com/docs/community-sharing" />
        <meta property="og:title" content="Community Sharing - Share AI Art & Get Inspired" />
        <meta property="og:description" content="Join a thriving community of AI artists to share, discover, and learn." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Share2 className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Tools & Features</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Community Sharing: Connect, Share & Inspire
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Join thousands of AI artists in the PixCraft community. Share your creations, discover 
            amazing artwork, learn from shared prompts, and get inspired by fellow creators.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80" 
            alt="Creative community of artists sharing and collaborating on digital artwork"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            A thriving community of AI artists sharing inspiration and techniques
          </figcaption>
        </figure>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Why Join the Community?</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Global Exposure</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Share your work with thousands of viewers worldwide. Get your art seen, appreciated, 
                  and discovered by potential clients and collaborators.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Learn from the Best</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  See exactly what prompts and settings top creators use. Learn new techniques by 
                  studying successful works and their creation process.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Get Feedback</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Receive likes, comments, and constructive feedback on your creations. Understand 
                  what resonates with audiences to improve your craft.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">Build Connections</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Connect with like-minded artists, collaborate on projects, and build a network 
                  of creative professionals in the AI art space.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Community Features</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Share2 className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">One-Click Sharing</h3>
                <p className="text-muted-foreground text-sm">
                  Share your generated images to the community gallery instantly. Choose to share 
                  publicly or keep them in your private collection. Control whether to include 
                  your prompt and settings.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MessageCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Comments & Discussions</h3>
                <p className="text-muted-foreground text-sm">
                  Engage with other artists through comments. Ask questions about techniques, 
                  share tips, and build meaningful conversations around AI art creation.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Heart className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Likes & Collections</h3>
                <p className="text-muted-foreground text-sm">
                  Like images to show appreciation and save them to your personal collections. 
                  Organize saved images by theme, style, or any category you choose.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Users className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Follow Creators</h3>
                <p className="text-muted-foreground text-sm">
                  Follow your favorite artists to see their new creations in your feed. Build 
                  your own following by consistently sharing quality work.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Trophy className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Challenges & Contests</h3>
                <p className="text-muted-foreground text-sm">
                  Participate in regular community challenges with specific themes or constraints. 
                  Win prizes, get featured, and push your creative boundaries.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Explore the Gallery</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            The community gallery is your window into what's possible with PixCraft AI. Browse 
            curated collections, trending images, and hidden gems from creators worldwide.
          </p>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">Trending</div>
                <p className="text-muted-foreground text-xs">Most liked this week</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">Featured</div>
                <p className="text-muted-foreground text-xs">Staff picks & highlights</p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary mb-1">New</div>
                <p className="text-muted-foreground text-xs">Fresh uploads from artists</p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <h3 className="font-semibold text-foreground mb-4">Browse by Category</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "Portraits", "Landscapes", "Fantasy", "Sci-Fi", "Abstract", 
                "Animals", "Architecture", "Anime", "Photorealistic", "Concept Art",
                "Product Design", "Fashion", "Food", "Nature", "Space"
              ].map((category, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-card border border-border rounded-full text-sm text-foreground hover:bg-primary/10 hover:border-primary/20 cursor-pointer transition-colors"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">How to Share Your Work</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                1
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Generate Your Image</h3>
                <p className="text-muted-foreground text-sm">
                  Create something you're proud of using any PixCraft AI tool. The best shared 
                  images often come from experimentation and refinement.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                2
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Click Share</h3>
                <p className="text-muted-foreground text-sm">
                  Select the share icon on any generated image. Choose "Share to Community" from 
                  the options menu to open the sharing dialog.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                3
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Add Details</h3>
                <p className="text-muted-foreground text-sm">
                  Give your image a title and description. Add relevant tags to help others 
                  discover your work. Choose whether to include your prompt.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shrink-0">
                4
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Publish</h3>
                <p className="text-muted-foreground text-sm">
                  Review your submission and click "Publish." Your image will appear in the 
                  community feed and your profile for others to discover.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Prompt Sharing</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            One of the most valuable aspects of the community is prompt sharing. Learn exactly 
            how amazing images were created and use that knowledge to improve your own work.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Share Your Prompts</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Help others learn by including your prompt when sharing. You can share the full 
                  prompt or choose to share just partial information.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Full prompt and settings</li>
                  <li>• Prompt only (no settings)</li>
                  <li>• Key keywords only</li>
                  <li>• Hidden (image only)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Learn from Others</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  When viewing community images with shared prompts, you can copy the prompt 
                  directly and use it as a starting point for your own creations.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• One-click prompt copy</li>
                  <li>• See exact settings used</li>
                  <li>• Remix with your own twist</li>
                  <li>• Save to prompt library</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Community Guidelines</h2>
          
          <div className="bg-muted/30 border border-border rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Shield className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground">Our Commitment to a Safe Community</h3>
            </div>
            <p className="text-muted-foreground text-sm mb-4">
              We're committed to maintaining a welcoming, respectful, and inspiring community 
              for all members. Please follow these guidelines when participating.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Be Respectful</h4>
                <p className="text-muted-foreground text-sm">
                  Treat all community members with respect. Constructive feedback is welcome; 
                  harassment and negativity are not.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Original Work</h4>
                <p className="text-muted-foreground text-sm">
                  Only share images you've created with PixCraft AI. Don't upload work from 
                  other sources or claim others' work as your own.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Appropriate Content</h4>
                <p className="text-muted-foreground text-sm">
                  The community is for all ages. Explicit, violent, or offensive content is 
                  not allowed. Use content warnings when appropriate.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg">
              <div className="p-2 bg-green-500/10 rounded-full">
                <CheckCircle className="h-5 w-5 text-green-500" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-1">Give Credit</h4>
                <p className="text-muted-foreground text-sm">
                  If you use someone's shared prompt as inspiration, consider giving them a 
                  shoutout. It encourages more sharing and builds community.
                </p>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Join the Community</h2>
          <p className="text-muted-foreground mb-6">
            Connect with thousands of AI artists, share your work, and get inspired today.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              <Users className="h-5 w-5 mr-2" />
              Explore Community
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default CommunitySharingPage;
