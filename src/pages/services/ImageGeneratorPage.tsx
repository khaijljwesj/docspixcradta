import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Image } from "lucide-react";

const ImageGeneratorPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>AI Image Generator - PixCraft AI</title>
        <meta name="description" content="Create stunning AI-generated images from text prompts. Generate unique artwork, photos, and designs with our powerful image generator." />
      </Helmet>

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Image className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Image Generator</h1>
              <p className="text-foreground/60">Create stunning images with AI</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-foreground/80 mb-8">
              Transform your ideas into stunning visuals with our state-of-the-art AI image generation technology.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Coming Soon</h2>
              <p className="text-foreground/70">
                Detailed article content will be added here. This page will cover all aspects of our Image Generator service.
              </p>
            </section>
          </div>
        </article>
      </div>
    </DocsLayout>
  );
};

export default ImageGeneratorPage;
