import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Camera } from "lucide-react";

const Image2PromptPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>Image to Prompt Generator - PixCraft AI</title>
        <meta name="description" content="Convert any image into detailed AI prompts. Reverse engineer images to understand their composition and recreate similar artwork." />
      </Helmet>

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Camera className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Image2Prompt Generator</h1>
              <p className="text-foreground/60">Convert images into detailed prompts</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-foreground/80 mb-8">
              Upload any image and our AI will analyze it to generate detailed prompts that can recreate similar artwork.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Coming Soon</h2>
              <p className="text-foreground/70">
                Detailed article content will be added here. This page will cover all aspects of our Image2Prompt Generator service.
              </p>
            </section>
          </div>
        </article>
      </div>
    </DocsLayout>
  );
};

export default Image2PromptPage;
