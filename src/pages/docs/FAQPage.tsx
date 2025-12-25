import { Link } from "react-router-dom";
import { ChevronRight, ThumbsUp, ThumbsDown, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import DocsLayout from "@/components/layout/DocsLayout";
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import StructuredData from "@/components/seo/StructuredData";

const faqCategories = [
  {
    title: "Getting Started",
    items: [
      {
        question: "What is PixCraft AI?",
        answer: "PixCraft AI is a free-to-use AI-powered image generation tool that transforms your text descriptions into stunning, high-quality images. Our advanced models support photorealistic images, artistic styles, anime, 3D renders, and more."
      },
      {
        question: "How do I create an account?",
        answer: "Simply visit pixcraftai.com and click 'Get Started'. You can sign up with your email address or continue with Google. New users receive 50 free credits to start generating images immediately."
      },
      {
        question: "Is PixCraft AI free to use?",
        answer: "Yes! PixCraft AI offers a generous free tier with 50 credits for new users and daily free credits. For more intensive usage, we offer Pro, Team, and Enterprise plans with additional features and credits."
      },
    ]
  },
  {
    title: "Image Generation",
    items: [
      {
        question: "What are the best practices for writing prompts?",
        answer: "Effective prompts should include: 1) A clear subject description, 2) Setting or environment details, 3) Style references (photorealistic, anime, etc.), 4) Lighting and mood, 5) Specific details you want to see. Be descriptive but concise."
      },
      {
        question: "What aspect ratios are supported?",
        answer: "PixCraft AI supports multiple aspect ratios including 1:1 (square), 16:9 (landscape), 9:16 (portrait), 4:3, 3:4, 21:9 (ultrawide), and more. You can select the aspect ratio before generating your image."
      },
      {
        question: "How does the Magic Prompt feature work?",
        answer: "Magic Prompt uses AI to enhance your simple prompts with additional details, improving the quality and specificity of generated images. It automatically adds relevant style cues, lighting descriptions, and composition guidance."
      },
      {
        question: "What's the maximum resolution I can generate?",
        answer: "Free users can generate images up to 1024x1024 pixels. Pro users can access up to 2048x2048, and our Image Upscaling feature can enhance images up to 4x their original resolution."
      },
    ]
  },
  {
    title: "Features & Tools",
    items: [
      {
        question: "What is Canvas Editor?",
        answer: "Canvas Editor is our built-in image editing tool that allows you to make adjustments to generated images. You can use inpainting to modify specific areas, outpainting to extend images, and apply various filters and effects."
      },
      {
        question: "How does Image Upscaling work?",
        answer: "Our AI-powered upscaling increases image resolution while preserving details and adding realistic textures. You can upscale images up to 4x their original size without significant quality loss."
      },
      {
        question: "Can I generate consistent characters across multiple images?",
        answer: "Yes! Our Character Reference feature allows you to upload a reference image and generate new images with the same character in different poses, settings, and styles while maintaining visual consistency."
      },
    ]
  },
  {
    title: "Plans & Pricing",
    items: [
      {
        question: "What's included in the Free plan?",
        answer: "The Free plan includes 50 starting credits, daily free credits, access to standard models, watermarked images, and community sharing features. Perfect for trying out PixCraft AI."
      },
      {
        question: "What additional features do Pro users get?",
        answer: "Pro users enjoy: unlimited generations, priority processing, no watermarks, access to advanced models, seed control, negative prompts, API access, and higher resolution outputs."
      },
      {
        question: "Do credits expire?",
        answer: "Daily free credits reset every 24 hours. Purchased credits and monthly plan credits roll over for up to 90 days. Enterprise plans have customizable credit policies."
      },
    ]
  },
  {
    title: "API & Integration",
    items: [
      {
        question: "How do I access the API?",
        answer: "API access is available for Pro and higher plans. Navigate to your account settings to generate an API key. Our RESTful API supports all generation features with detailed documentation."
      },
      {
        question: "What are the API rate limits?",
        answer: "Rate limits vary by plan: Pro users get 60 requests/minute, Team users get 200 requests/minute, and Enterprise users have customizable limits. All plans include burst protection."
      },
      {
        question: "Are there SDKs available?",
        answer: "Yes! We offer official SDKs for Python, JavaScript/TypeScript, and Node.js. Community-maintained SDKs are available for Go, Ruby, and other languages."
      },
    ]
  },
];

const FeedbackButtons = () => {
  const [feedback, setFeedback] = useState<'yes' | 'no' | null>(null);
  
  return (
    <div className="flex items-center gap-4 py-6 mt-8 border-t border-border">
      <span className="text-sm text-muted-foreground">Was this helpful?</span>
      <Button 
        variant="outline" 
        size="sm" 
        className={`gap-2 transition-all duration-300 ${
          feedback === 'yes' 
            ? 'bg-green-500/20 border-green-500 text-green-400 scale-110' 
            : 'hover:scale-105'
        }`}
        onClick={() => setFeedback(feedback === 'yes' ? null : 'yes')}
      >
        <ThumbsUp className={`h-4 w-4 transition-transform duration-300 ${feedback === 'yes' ? 'animate-bounce' : ''}`} /> 
        Yes
      </Button>
      <Button 
        variant="outline" 
        size="sm" 
        className={`gap-2 transition-all duration-300 ${
          feedback === 'no' 
            ? 'bg-red-500/20 border-red-500 text-red-400 scale-110' 
            : 'hover:scale-105'
        }`}
        onClick={() => setFeedback(feedback === 'no' ? null : 'no')}
      >
        <ThumbsDown className={`h-4 w-4 transition-transform duration-300 ${feedback === 'no' ? 'animate-bounce' : ''}`} /> 
        No
      </Button>
    </div>
  );
};

const FAQPage = () => {
  // Flatten all FAQs for structured data
  const allFaqs = faqCategories.flatMap(category => 
    category.items.map(item => ({
      question: item.question,
      answer: item.answer
    }))
  );

  return (
    <DocsLayout>
      <StructuredData
        type="FAQPage"
        title="Frequently Asked Questions - PixCraft AI"
        description="Find answers to common questions about PixCraft AI including features, pricing, image generation, and more."
        url="/docs/faq"
        faqs={allFaqs}
      />
      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">FAQ</span>
        </nav>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold gradient-text mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-muted-foreground">
            Find answers to common questions about PixCraft AI. Can't find what you're looking for?{" "}
            <Link to="/docs/contact" className="text-primary hover:underline">Contact our support team</Link>.
          </p>
        </div>

        {/* FAQ Sections */}
        <div className="space-y-12">
          {faqCategories.map((category) => (
            <section key={category.title}>
              <h2 className="text-2xl font-bold text-foreground mb-6">{category.title}</h2>
              
              <Accordion type="single" collapsible className="space-y-2">
                {category.items.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`${category.title}-${index}`}
                    className="border border-border rounded-lg bg-card px-4 data-[state=open]:bg-card/80"
                  >
                    <AccordionTrigger className="text-left text-foreground hover:text-primary hover:no-underline py-4">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </div>

        {/* Still have questions */}
        <section className="mt-16 p-8 rounded-2xl border border-border bg-card text-center">
          <h2 className="text-2xl font-bold text-foreground mb-3">
            Still have questions?
          </h2>
          <p className="text-muted-foreground mb-6">
            Our support team is here to help. Reach out anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="bg-gradient-primary text-primary-foreground">
              <a href="mailto:pixcraftai1@gmail.com">Contact Support</a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://www.facebook.com/share/g/1JGtpDZeek/" target="_blank" rel="noopener noreferrer">Join Community</a>
            </Button>
          </div>
        </section>

        {/* Feedback */}
        <FeedbackButtons />

        {/* Navigation */}
        <div className="flex justify-between items-center py-8 border-t border-border">
          <Link
            to="/docs/quick-start"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <div>
              <p className="text-xs text-muted-foreground">Previous</p>
              <p className="font-medium">Quick Start Guide</p>
            </div>
          </Link>
          <Link
            to="/docs/text-to-image"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
          >
            <div>
              <p className="text-xs text-muted-foreground">Next</p>
              <p className="font-medium">Text-to-Image</p>
            </div>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </DocsLayout>
  );
};

export default FAQPage;
