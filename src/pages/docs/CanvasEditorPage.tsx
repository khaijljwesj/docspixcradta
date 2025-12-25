import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PenTool, Layers, Move, Brush, Type, Eraser, Square, Circle, Download, Undo } from "lucide-react";

const CanvasEditorPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Canvas Editor - AI Image Editing Tools | PixCraft AI</title>
        <meta name="description" content="Master PixCraft AI's powerful Canvas Editor for AI image editing. Learn brush tools, layers, shapes, text overlays, and professional editing features." />
        <meta name="keywords" content="AI canvas editor, image editing tools, PixCraft canvas, AI image editor, digital canvas, brush tools, layer editing" />
        <link rel="canonical" href="https://pixcraftai.com/docs/canvas-editor" />
        <meta property="og:title" content="Canvas Editor - AI Image Editing Tools" />
        <meta property="og:description" content="Professional AI image editing with powerful canvas tools and features." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        <header className="mb-12">
          <div className="flex items-center gap-2 text-primary mb-4">
            <PenTool className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Tools & Features</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Canvas Editor: Professional AI Image Editing
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Unlock the full potential of your AI-generated images with PixCraft AI's powerful Canvas Editor. 
            Combine AI generation with professional editing tools for complete creative control.
          </p>
        </header>

        <figure className="mb-12 rounded-xl overflow-hidden border border-border">
          <img 
            src="https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=1200&q=80" 
            alt="Professional digital canvas editor interface with editing tools and layers"
            className="w-full h-64 md:h-80 object-cover"
            loading="eager"
          />
          <figcaption className="text-sm text-muted-foreground p-4 bg-muted/50 text-center">
            PixCraft AI Canvas Editor - Where AI generation meets professional editing
          </figcaption>
        </figure>

        <nav className="mb-12 p-6 bg-muted/30 rounded-xl border border-border">
          <h2 className="text-lg font-semibold text-foreground mb-4">What You'll Learn</h2>
          <ul className="grid md:grid-cols-2 gap-2 text-sm">
            <li><a href="#overview" className="text-primary hover:underline">Canvas Editor Overview</a></li>
            <li><a href="#tools" className="text-primary hover:underline">Essential Tools</a></li>
            <li><a href="#layers" className="text-primary hover:underline">Working with Layers</a></li>
            <li><a href="#ai-integration" className="text-primary hover:underline">AI Integration Features</a></li>
            <li><a href="#export" className="text-primary hover:underline">Export Options</a></li>
            <li><a href="#tips" className="text-primary hover:underline">Pro Tips</a></li>
          </ul>
        </nav>

        <section id="overview" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Canvas Editor Overview</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            The Canvas Editor is PixCraft AI's integrated image editing workspace that allows you to refine, 
            modify, and enhance your AI-generated images. Unlike simple viewers, the Canvas Editor provides 
            a full suite of professional editing tools that work seamlessly with AI generation.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                  <Brush className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Drawing Tools</h3>
                <p className="text-muted-foreground text-sm">
                  Brushes, pencils, and drawing tools for manual additions
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                  <Layers className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Layer System</h3>
                <p className="text-muted-foreground text-sm">
                  Non-destructive editing with multiple layers
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6 text-center">
                <div className="p-3 bg-primary/10 rounded-full inline-block mb-4">
                  <Move className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Transform Tools</h3>
                <p className="text-muted-foreground text-sm">
                  Resize, rotate, and position elements precisely
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="tools" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Essential Canvas Tools</h2>
          
          <div className="space-y-4">
            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Move className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Selection Tool (V)</h3>
                <p className="text-muted-foreground text-sm">
                  Select, move, and transform objects on the canvas. Click to select single objects, 
                  or drag to create a selection box for multiple items. Hold Shift to add to selection.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Brush className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Brush Tool (B)</h3>
                <p className="text-muted-foreground text-sm">
                  Free-hand drawing with customizable brush size, opacity, and hardness. Perfect for 
                  adding details, creating masks for inpainting, or artistic touches to your images.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Eraser className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Eraser Tool (E)</h3>
                <p className="text-muted-foreground text-sm">
                  Remove unwanted elements or create transparent areas. Adjustable size and hardness 
                  for precise erasing. Works on the active layer only for non-destructive editing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Square className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Shape Tools (U)</h3>
                <p className="text-muted-foreground text-sm">
                  Create rectangles, circles, polygons, and custom shapes. Set fill colors, stroke 
                  width, and corner radius. Perfect for creating frames, masks, and design elements.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 bg-card border border-border rounded-xl">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Type className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">Text Tool (T)</h3>
                <p className="text-muted-foreground text-sm">
                  Add text overlays with full typography control. Choose fonts, sizes, colors, and 
                  effects. Great for adding watermarks, captions, or creating graphic designs.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="layers" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Working with Layers</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            The layer system allows non-destructive editing by stacking elements on separate layers. 
            This means you can always go back and modify individual elements without affecting others.
          </p>

          <div className="bg-muted/30 border border-border rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-4">Layer Panel Features</h3>
            <ul className="space-y-3 text-muted-foreground text-sm">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>Visibility Toggle:</strong> Show/hide layers with the eye icon
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>Lock Layer:</strong> Prevent accidental edits to important layers
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>Opacity Control:</strong> Adjust layer transparency from 0-100%
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>Blend Modes:</strong> Change how layers interact (Normal, Multiply, Screen, etc.)
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <strong>Layer Ordering:</strong> Drag to reorder layers in the stack
              </li>
            </ul>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Create New Layer</h3>
                <p className="text-muted-foreground text-sm">
                  Click the + button in the Layers panel or press Ctrl/Cmd + Shift + N to create a 
                  new empty layer above the current selection.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-2">Merge Layers</h3>
                <p className="text-muted-foreground text-sm">
                  Select multiple layers and right-click to merge them into a single layer. Use 
                  Ctrl/Cmd + E to merge with the layer below.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="ai-integration" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">AI Integration Features</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            The Canvas Editor seamlessly integrates with PixCraft AI's generation capabilities, 
            allowing you to combine manual editing with AI-powered enhancements.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">AI Inpainting</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Use the brush tool to mask areas, then let AI regenerate those sections based on 
                  your prompt. Perfect for removing objects or adding new elements.
                </p>
                <div className="text-xs text-primary font-medium">
                  Brush → Mask Area → Enter Prompt → Generate
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">AI Outpainting</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Extend your canvas beyond the original boundaries and let AI fill in the new areas 
                  while maintaining consistency with the original image.
                </p>
                <div className="text-xs text-primary font-medium">
                  Expand Canvas → Select Empty Areas → Generate
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Image-to-Image on Canvas</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Transform your sketches or rough compositions into polished AI-generated artwork 
                  directly on the canvas.
                </p>
                <div className="text-xs text-primary font-medium">
                  Draw Sketch → Apply Image-to-Image → Refine
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Smart Selection</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  AI-powered selection tools that automatically detect and select subjects, 
                  backgrounds, or specific elements in your image.
                </p>
                <div className="text-xs text-primary font-medium">
                  Click Subject → Auto-Select → Edit or Replace
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <section id="export" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Export Options</h2>
          
          <div className="bg-muted/30 border border-border rounded-xl p-6 mb-6">
            <div className="flex items-center gap-3 mb-4">
              <Download className="h-5 w-5 text-primary" />
              <h3 className="font-semibold text-foreground">Supported Export Formats</h3>
            </div>
            <div className="grid md:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-card border border-border rounded-lg text-center">
                <div className="font-semibold text-foreground">PNG</div>
                <div className="text-muted-foreground text-xs">Lossless, transparency</div>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg text-center">
                <div className="font-semibold text-foreground">JPEG</div>
                <div className="text-muted-foreground text-xs">Compressed, web-ready</div>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg text-center">
                <div className="font-semibold text-foreground">WebP</div>
                <div className="text-muted-foreground text-xs">Modern, optimized</div>
              </div>
              <div className="p-3 bg-card border border-border rounded-lg text-center">
                <div className="font-semibold text-foreground">PSD</div>
                <div className="text-muted-foreground text-xs">Preserves layers</div>
              </div>
            </div>
          </div>
        </section>

        <section id="tips" className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Pro Tips</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Undo className="h-4 w-4 text-primary" />
                  <h3 className="font-semibold text-foreground">Unlimited Undo</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Use Ctrl/Cmd + Z for unlimited undo. Your entire editing history is preserved 
                  during the session.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Keyboard Shortcuts</h3>
                <p className="text-muted-foreground text-sm">
                  Press ? or H to view all keyboard shortcuts. Learning shortcuts dramatically 
                  speeds up your workflow.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Work Non-Destructively</h3>
                <p className="text-muted-foreground text-sm">
                  Always work on new layers when making edits. This preserves your original and 
                  allows easy corrections.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Save Projects</h3>
                <p className="text-muted-foreground text-sm">
                  Save your work as a project file to preserve layers and history. Export final 
                  images separately.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Start Editing Today</h2>
          <p className="text-muted-foreground mb-6">
            Experience the power of AI-enhanced image editing with PixCraft AI's Canvas Editor.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="https://pixcraftai.com" target="_blank" rel="noopener noreferrer">
              <PenTool className="h-5 w-5 mr-2" />
              Open Canvas Editor
            </a>
          </Button>
        </aside>
      </article>
    </DocsLayout>
  );
};

export default CanvasEditorPage;
