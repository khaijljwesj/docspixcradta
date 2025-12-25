import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Brain } from "lucide-react";

const AIHumanizerPage = () => {
  return (
    <DocsLayout>
      <Helmet>
        <title>AI Humanizer - PixCraft AI</title>
        <meta name="description" content="Transform AI-generated content into natural, human-like text. Make your AI content undetectable and more authentic." />
      </Helmet>

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-xl bg-primary/10">
              <Brain className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">AI Humanizer</h1>
              <p className="text-foreground/60">Make AI content sound natural</p>
            </div>
          </div>

          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-foreground/80 mb-8">
              Transform AI-generated text into natural, human-sounding content that bypasses AI detection tools.
            </p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-foreground mb-4">Coming Soon</h2>
              <p className="text-foreground/70">
                Detailed article content will be added here. This page will cover all aspects of our AI Humanizer service.
              </p>
            </section>
          </div>
        </article>
      </div>
    </DocsLayout>
  );
};

export default AIHumanizerPage;
