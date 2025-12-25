import { Helmet } from "react-helmet";
import DocsLayout from "@/components/layout/DocsLayout";
import { Volume2, Sparkles, Zap, Target, Clock, CheckCircle, Mic, Languages, Settings, Headphones } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import StructuredData from "@/components/seo/StructuredData";

const AISpeechGeneratorPage = () => {
  const faqs = [
    {
      question: "What is an AI Speech Generator?",
      answer: "An AI Speech Generator converts written text into natural-sounding speech. It uses advanced AI to create human-like voices for voiceovers, narrations, and audio content."
    },
    {
      question: "How natural do the AI voices sound?",
      answer: "Our AI voices are incredibly lifelike, with natural intonation, emotion, and pacing. Most listeners cannot distinguish them from human speakers."
    },
    {
      question: "What languages and accents are available?",
      answer: "We support 50+ languages including English (US, UK, Australian), Spanish, French, German, Japanese, Chinese, and many more, each with multiple voice options."
    },
    {
      question: "Can I use the audio for commercial projects?",
      answer: "Yes! All audio generated with PixCraft AI can be used for personal and commercial projects including videos, podcasts, ads, and e-learning content."
    },
    {
      question: "What audio formats can I download?",
      answer: "Generated speech can be downloaded in MP3, WAV, and other common audio formats suitable for any platform or use case."
    }
  ];

  return (
    <DocsLayout>
      <Helmet>
        <title>AI Speech Generator - Text to Natural Voice | PixCraft AI</title>
        <meta name="description" content="Convert text to natural-sounding speech with AI. Generate professional voiceovers, narrations, and audio content in 50+ languages with lifelike AI voices." />
        <meta name="keywords" content="AI speech generator, text to speech, AI voice, voiceover generator, TTS, AI narration, voice synthesis" />
        <link rel="canonical" href="https://pixcraftai.com/ai-speech-generator" />
        <meta property="og:title" content="AI Speech Generator - Text to Natural Voice | PixCraft AI" />
        <meta property="og:description" content="Convert text to lifelike speech instantly. Generate professional voiceovers in 50+ languages with AI." />
        <meta property="og:url" content="https://pixcraftai.com/ai-speech-generator" />
        <meta property="og:type" content="website" />
      </Helmet>

      <StructuredData
        type="Article"
        title="AI Speech Generator - Text to Natural Voice"
        description="Convert text to natural-sounding speech with AI. Generate professional voiceovers and narrations in 50+ languages."
        url="https://pixcraftai.com/ai-speech-generator"
        faqs={faqs}
      />

      <div className="flex gap-10 px-6 py-8">
        <article className="flex-1 min-w-0 max-w-4xl">
          {/* Hero Section */}
          <header className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-primary/10">
                <Volume2 className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">AI Speech Generator</h1>
                <p className="text-foreground/60">Transform text into natural, lifelike speech</p>
              </div>
            </div>

            <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
              Need professional voiceovers without hiring voice actors? <strong>PixCraft AI's Speech Generator</strong> converts your text into incredibly natural speech in seconds – perfect for videos, podcasts, presentations, and more.
            </p>

            <div className="relative rounded-2xl overflow-hidden mb-6">
              <img 
                src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&h=600&fit=crop" 
                alt="AI Speech Generator creating natural voiceovers"
                className="w-full h-64 object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-6">
                <span className="text-foreground font-medium">Give your content a voice</span>
              </div>
            </div>
          </header>

          {/* The Problem Section */}
          <section className="mb-10" aria-labelledby="problem-section">
            <h2 id="problem-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Target className="h-6 w-6 text-destructive" />
              The Voiceover Challenge
            </h2>
            
            <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-6 mb-6">
              <p className="text-foreground/80 mb-4">
                Audio content is essential, but getting quality voiceovers is difficult:
              </p>
              <ul className="space-y-3 text-foreground/70">
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Professional voice actors are expensive ($100-$500+ per project)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Recording your own voice requires equipment and skills</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Revisions mean re-recording and additional costs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Old TTS systems sound robotic and unnatural</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-destructive mt-1">✗</span>
                  <span>Need multiple languages? Multiply all those challenges</span>
                </li>
              </ul>
            </div>
          </section>

          {/* The Solution Section */}
          <section className="mb-10" aria-labelledby="solution-section">
            <h2 id="solution-section" className="text-2xl font-semibold text-foreground mb-4 flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              The Solution: AI Voice Generation
            </h2>

            <p className="text-foreground/80 mb-6">
              <strong>PixCraft AI</strong> uses state-of-the-art neural networks to generate speech that sounds genuinely human. Natural intonation, emotional expression, and perfect pacing – all at a fraction of the cost of traditional voiceovers.
            </p>

            <div className="bg-primary/10 border border-primary/20 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-foreground mb-3">✨ Voices That Sound Human</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-3">
                  <Mic className="h-5 w-5 text-primary" />
                  <span className="text-foreground">Natural intonation and rhythm</span>
                </div>
                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-3">
                  <Headphones className="h-5 w-5 text-primary" />
                  <span className="text-foreground">Emotional expression and emphasis</span>
                </div>
                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-3">
                  <Languages className="h-5 w-5 text-primary" />
                  <span className="text-foreground">50+ languages and accents</span>
                </div>
              </div>
            </div>
          </section>

          {/* How It Works Section */}
          <section className="mb-10" aria-labelledby="how-it-works">
            <h2 id="how-it-works" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Zap className="h-6 w-6 text-primary" />
              How It Works
            </h2>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">1</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Enter Your Text</h3>
                  <p className="text-sm text-foreground/70">Paste or type the text you want converted to speech</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">2</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Choose a Voice</h3>
                  <p className="text-sm text-foreground/70">Select from dozens of voices, languages, and styles</p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-primary">3</span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Download Audio</h3>
                  <p className="text-sm text-foreground/70">Get your natural-sounding voiceover instantly</p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-10" aria-labelledby="features-section">
            <h2 id="features-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Mic className="h-6 w-6 text-primary" />
              Powerful Features
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Languages className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">50+ Languages</h3>
                  <p className="text-sm text-foreground/70">
                    English, Spanish, French, German, Japanese, Chinese, Arabic, and many more with native accents.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Mic className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Multiple Voice Styles</h3>
                  <p className="text-sm text-foreground/70">
                    Professional, friendly, authoritative, conversational – choose the tone that fits.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Settings className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Adjustable Settings</h3>
                  <p className="text-sm text-foreground/70">
                    Control speed, pitch, and emphasis to get exactly the delivery you want.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50">
                <CardContent className="p-5">
                  <Zap className="h-8 w-8 text-primary mb-3" />
                  <h3 className="font-semibold text-foreground mb-2">Instant Generation</h3>
                  <p className="text-sm text-foreground/70">
                    Get audio in seconds, make unlimited revisions at no extra cost.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Benefits Section */}
          <section className="mb-10" aria-labelledby="benefits-section">
            <h2 id="benefits-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-primary" />
              Why Choose AI Speech
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {[
                { title: "Save 90% on Voiceovers", description: "No more expensive voice actor fees" },
                { title: "Instant Results", description: "Generate audio in seconds, not days" },
                { title: "Unlimited Revisions", description: "Edit text and regenerate instantly" },
                { title: "Consistent Quality", description: "Same perfect voice every time" },
                { title: "Global Reach", description: "Create content in any language" },
                { title: "Commercial License", description: "Use for any project, free or paid" }
              ].map((benefit, index) => (
                <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-card/30 border border-border/30">
                  <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-medium text-foreground">{benefit.title}</h3>
                    <p className="text-sm text-foreground/70">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Use Cases Section */}
          <section className="mb-10" aria-labelledby="use-cases">
            <h2 id="use-cases" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Target className="h-6 w-6 text-primary" />
              Perfect For
            </h2>

            <div className="space-y-4">
              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎬 Video Creators</h3>
                <p className="text-foreground/70">Add professional narration to YouTube videos, tutorials, and documentaries.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎓 E-Learning</h3>
                <p className="text-foreground/70">Create engaging audio for online courses, training materials, and educational content.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">🎙️ Podcasters</h3>
                <p className="text-foreground/70">Generate intros, outros, and sponsor messages with consistent quality.</p>
              </div>

              <div className="bg-card/50 rounded-xl p-5 border border-border/50">
                <h3 className="font-semibold text-foreground mb-2">📱 App Developers</h3>
                <p className="text-foreground/70">Add voice feedback, notifications, and accessibility features to applications.</p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-10" aria-labelledby="cta-section">
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl p-8 text-center border border-primary/30">
              <h2 id="cta-section" className="text-2xl font-bold text-foreground mb-3">
                Give Your Content a Voice
              </h2>
              <p className="text-foreground/80 mb-6 max-w-xl mx-auto">
                Create professional voiceovers in seconds. Natural, lifelike, and affordable.
              </p>
              <Button size="lg" className="gap-2" asChild>
                <a href="https://pixcraftai.com/ai-speech-generator" target="_blank" rel="noopener noreferrer">
                  <Volume2 className="h-5 w-5" />
                  Try Speech Generator Free
                </a>
              </Button>
              <p className="text-sm text-foreground/60 mt-4">
                Available at <a href="https://pixcraftai.com/ai-speech-generator" className="text-primary hover:underline">pixcraftai.com/ai-speech-generator</a>
              </p>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-10" aria-labelledby="faq-section">
            <h2 id="faq-section" className="text-2xl font-semibold text-foreground mb-6 flex items-center gap-2">
              <Clock className="h-6 w-6 text-primary" />
              Frequently Asked Questions
            </h2>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-card/50 rounded-xl p-5 border border-border/50">
                  <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                  <p className="text-foreground/70">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Final CTA */}
          <section className="text-center py-8 border-t border-border/50">
            <p className="text-foreground/80 mb-4">
              Join thousands using <strong>PixCraft AI</strong> for professional voiceovers.
            </p>
            <a 
              href="https://pixcraftai.com/ai-speech-generator" 
              className="text-primary hover:underline font-medium"
            >
              Start generating speech at pixcraftai.com/ai-speech-generator →
            </a>
          </section>
        </article>
      </div>
    </DocsLayout>
  );
};

export default AISpeechGeneratorPage;
