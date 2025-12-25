import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Maximize } from "lucide-react";

const ImageUpscalerPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>AI Image Upscaler - PixCraft AI</title>
        <meta name="description" content="Enhance and upscale your images with AI. Increase resolution up to 4x while maintaining quality and adding details." />
      </Helmet>

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Maximize className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Image Upscaler</h1>
              <p className="text-foreground/60">Enhance image resolution with AI</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-foreground/80 mb-8">
              Upscale your images to higher resolutions while preserving and enhancing details using our AI-powered upscaler.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Coming Soon</h2>
              <p className="text-foreground/70">
                Detailed article content will be added here. This page will cover all aspects of our Image Upscaler service.
              </p>
            </section>
          </div>
        </article>
      </div>
    </DocsLayout>
  );
};

export default ImageUpscalerPage;
