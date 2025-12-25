import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Lightbulb } from "lucide-react";

const AIPromptGeneratorPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>AI Prompt Generator - PixCraft AI</title>
        <meta name="description" content="Generate creative and effective prompts for AI image generation. Get inspiration and ideas for stunning AI artwork." />
      </Helmet>

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Lightbulb className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">AI Prompt Generator</h1>
              <p className="text-foreground/60">Create powerful prompts with AI assistance</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-foreground/80 mb-8">
              Let our AI help you craft the perfect prompts for generating stunning images with detailed descriptions and artistic styles.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Coming Soon</h2>
              <p className="text-foreground/70">
                Detailed article content will be added here. This page will cover all aspects of our AI Prompt Generator service.
              </p>
            </section>
          </div>
        </article>
      </div>
    </DocsLayout>
  );
};

export default AIPromptGeneratorPage;
