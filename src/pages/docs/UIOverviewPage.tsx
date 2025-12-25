import { useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Layout, Sidebar, Image, Settings, History, FolderOpen, ThumbsUp, ThumbsDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";

const tocItems = [
  { id: "introduction", title: "Introduction to PixCraft UI", level: 2 },
  { id: "main-dashboard", title: "Main Dashboard", level: 2 },
  { id: "prompt-area", title: "Prompt Input Area", level: 2 },
  { id: "settings-panel", title: "Settings Panel", level: 2 },
  { id: "generation-gallery", title: "Generation Gallery", level: 2 },
  { id: "sidebar-navigation", title: "Sidebar Navigation", level: 2 },
  { id: "keyboard-shortcuts", title: "Keyboard Shortcuts", level: 2 },
];

const FeedbackButtons = () => {
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);

  return (
    <div className="flex items-center gap-4">
      <span className="text-foreground/70">Was this helpful?</span>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFeedback('yes')}
        className={`transition-all duration-300 ${feedback === 'yes' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}
      >
        <ThumbsUp className={`h-4 w-4 mr-1 ${feedback === 'yes' ? 'text-cyan-400' : ''}`} />
        Yes
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setFeedback('no')}
        className={`transition-all duration-300 ${feedback === 'no' ? 'bg-foreground/10 scale-110 animate-bounce' : ''}`}
      >
        <ThumbsDown className={`h-4 w-4 mr-1 ${feedback === 'no' ? 'text-purple-400' : ''}`} />
        No
      </Button>
    </div>
  );
};

const UIOverviewPage = () => {
  return (
    <DocsLayout>
      {/* SEO Meta Content */}
      <title>UI Overview - PixCraft AI Interface Guide | Free AI Image Generator</title>
      <meta name="description" content="Complete guide to the PixCraft AI user interface. Learn about the dashboard, prompt area, settings panel, gallery, and navigation to maximize your AI art creation experience." />
      
      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/60 mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs/installation" className="hover:text-foreground transition-colors">Getting Started</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">UI Overview</span>
          </nav>

          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                PixCraft AI User Interface Overview
              </span>
            </h1>
            <p className="text-lg text-foreground/70 mb-4">
              Master the PixCraft AI interface and unlock your full creative potential. This comprehensive guide walks you through every element of our intuitive user interface, helping you navigate effortlessly and create stunning AI-generated images.
            </p>
            <div className="flex items-center gap-4 text-sm text-foreground/50">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                6 min read
              </span>
              <span>Last updated: December 2024</span>
            </div>
          </header>

          {/* Main Content */}
          <div className="prose prose-invert max-w-none">
            
            {/* Introduction */}
            <section id="introduction" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Introduction to the PixCraft AI Interface</h2>
              <p className="text-foreground/80 mb-4">
                The <strong>PixCraft AI</strong> interface is designed with simplicity and power in mind. Whether you're a first-time user or an experienced digital artist, our clean, intuitive layout makes AI image generation accessible and enjoyable at <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer" className="text-foreground underline hover:text-foreground/80">pixcraftai.com</a>.
              </p>
              <p className="text-foreground/80 mb-4">
                The interface consists of five main areas: the main dashboard, prompt input area, settings panel, generation gallery, and sidebar navigation. Let's explore each component in detail.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Quick Interface Overview</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <Layout className="h-5 w-5 text-cyan-400" />
                    <span className="text-foreground/80">Clean, distraction-free design</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Settings className="h-5 w-5 text-cyan-400" />
                    <span className="text-foreground/80">Easy-to-access generation settings</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Image className="h-5 w-5 text-cyan-400" />
                    <span className="text-foreground/80">Visual gallery for your creations</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Sidebar className="h-5 w-5 text-cyan-400" />
                    <span className="text-foreground/80">Organized navigation sidebar</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Main Dashboard */}
            <section id="main-dashboard" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Main Dashboard</h2>
              <p className="text-foreground/80 mb-4">
                The main dashboard is your command center for AI image generation. It's where you'll spend most of your time creating and managing your artwork.
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Header Bar</h3>
                  <p className="text-sm text-foreground/70">Located at the top, the header contains the PixCraft AI logo, main navigation links, search functionality, and your account menu. Access your profile, settings, and logout from here.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Central Workspace</h3>
                  <p className="text-sm text-foreground/70">The largest area of the screen where your generated images appear. Images display in a responsive grid that adapts to your screen size.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <h3 className="font-semibold text-foreground mb-2">Quick Actions</h3>
                  <p className="text-sm text-foreground/70">Quick access buttons for common actions like regenerate, download, upscale, and share appear when you hover over generated images.</p>
                </div>
              </div>

              <div className="mt-6">
                <Callout type="tip">
                  <strong>Navigation Tip:</strong> Use the PixCraft AI logo to quickly return to the main dashboard from anywhere in the application.
                </Callout>
              </div>
            </section>

            {/* Prompt Input Area */}
            <section id="prompt-area" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Prompt Input Area</h2>
              <p className="text-foreground/80 mb-4">
                The prompt input area is where the magic begins. This is where you describe the image you want to create.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border mb-6">
                <h3 className="font-semibold text-foreground mb-4">Prompt Area Components</h3>
                <ul className="space-y-3 text-foreground/80">
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Text Input Field:</span>
                    <span>Large, multi-line text area where you type your image description. Supports up to 1000 characters.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Negative Prompt:</span>
                    <span>Optional field to specify what you DON'T want in your image. Click "Add negative prompt" to reveal.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Generate Button:</span>
                    <span>The primary action button that starts the AI generation process. Shows a loading state while generating.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Prompt History:</span>
                    <span>Access your previous prompts with one click. Great for iterating on successful prompts.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-semibold text-foreground min-w-[140px]">Prompt Templates:</span>
                    <span>Pre-made prompt templates for common styles and themes to get you started quickly.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-card p-4 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-2">Magic Prompt Feature</h3>
                <p className="text-sm text-foreground/70">Click the magic wand icon to enhance your prompt automatically. PixCraft AI will add artistic details and improve your prompt for better results.</p>
              </div>
            </section>

            {/* Settings Panel */}
            <section id="settings-panel" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Settings Panel</h2>
              <p className="text-foreground/80 mb-4">
                The settings panel gives you fine-grained control over how your images are generated. Access it from the right side of the generation interface.
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Image className="h-4 w-4 text-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Aspect Ratio</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Choose from presets: 1:1, 16:9, 9:16, 4:3, 3:4, or custom dimensions.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Settings className="h-4 w-4 text-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">AI Model</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Select from multiple AI models optimized for different styles.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Layout className="h-4 w-4 text-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Batch Size</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Generate 1-4 images at once for more variety in results.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center">
                      <Settings className="h-4 w-4 text-foreground" />
                    </div>
                    <h3 className="font-semibold text-foreground">Advanced Options</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Seed control, guidance scale, and style strength settings.</p>
                </div>
              </div>
            </section>

            {/* Generation Gallery */}
            <section id="generation-gallery" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Generation Gallery</h2>
              <p className="text-foreground/80 mb-4">
                Your generation gallery stores all your created images for easy access and organization.
              </p>

              <div className="space-y-4">
                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <History className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Recent Generations</h3>
                  </div>
                  <p className="text-sm text-foreground/70">View your most recent creations. Images are automatically saved to your account (when logged in).</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <FolderOpen className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Collections</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Organize images into custom collections. Create folders for projects, styles, or themes.</p>
                </div>

                <div className="bg-card p-4 rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <Image className="h-5 w-5 text-cyan-400" />
                    <h3 className="font-semibold text-foreground">Image Actions</h3>
                  </div>
                  <p className="text-sm text-foreground/70">Each image in the gallery supports: Download, Upscale, Share, Copy Prompt, Remix, and Delete actions.</p>
                </div>
              </div>

              <div className="mt-6">
                <Callout type="info">
                  <strong>Storage Note:</strong> Free accounts can store up to 100 images. Upgrade to Pro for unlimited storage.
                </Callout>
              </div>
            </section>

            {/* Sidebar Navigation */}
            <section id="sidebar-navigation" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Sidebar Navigation</h2>
              <p className="text-foreground/80 mb-4">
                The left sidebar provides quick access to all major features and sections of PixCraft AI.
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <h3 className="font-semibold text-foreground mb-4">Sidebar Sections</h3>
                <ul className="space-y-2 text-foreground/80">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong>Home:</strong> Return to the main generation interface
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong>Explore:</strong> Discover community creations and trending images
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong>My Gallery:</strong> Access all your generated images
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong>Collections:</strong> Manage your organized image folders
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong>Favorites:</strong> Quick access to images you've liked
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                    <strong>Settings:</strong> Account and application preferences
                  </li>
                </ul>
              </div>
            </section>

            {/* Keyboard Shortcuts */}
            <section id="keyboard-shortcuts" className="mb-12">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Keyboard Shortcuts</h2>
              <p className="text-foreground/80 mb-4">
                Speed up your workflow with these handy keyboard shortcuts:
              </p>

              <div className="bg-card p-6 rounded-lg border border-border">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/80">Generate Image</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-sm text-foreground">Ctrl + Enter</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/80">Clear Prompt</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-sm text-foreground">Ctrl + Delete</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/80">Download Selected</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-sm text-foreground">Ctrl + D</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/80">Toggle Sidebar</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-sm text-foreground">Ctrl + B</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/80">Open Settings</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-sm text-foreground">Ctrl + ,</kbd>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-foreground/80">Search</span>
                    <kbd className="px-2 py-1 bg-muted rounded text-sm text-foreground">Ctrl + K</kbd>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <Button asChild className="bg-gradient-to-r from-cyan-400 to-purple-500 hover:opacity-90">
                  <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
                    Explore PixCraft AI <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </section>

          </div>

          {/* Feedback */}
          <section className="py-8 border-t border-border">
            <FeedbackButtons />
          </section>

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4">
            <Link to="/docs/account-settings" className="text-foreground/70 hover:text-foreground transition-colors">
              ← Account Settings
            </Link>
            <Link to="/docs/text-to-image" className="text-foreground/70 hover:text-foreground transition-colors">
              Text-to-Image Generation →
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default UIOverviewPage;
