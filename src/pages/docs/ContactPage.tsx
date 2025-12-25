import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { ChevronRight, Clock, Mail, MessageSquare, CreditCard, HelpCircle, ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import DocsLayout from "@/components/layout/DocsLayout";
import StructuredData from "@/components/seo/StructuredData";

const ContactPage = () => {
  return (
    <DocsLayout>
      <StructuredData
        type="WebPage"
        title="Contact Us - PixCraft AI Support"
        description="Get in touch with PixCraft AI support team. Contact us for product questions, billing inquiries, feature requests, and general assistance."
        url="/docs/contact"
      />
      <Helmet>
        <title>Contact Us - PixCraft AI Support | PixCraft AI</title>
        <meta name="description" content="Get in touch with PixCraft AI support team. Contact us for product questions, billing inquiries, feature requests, and general assistance at pixcraftai1@gmail.com." />
        <meta name="keywords" content="PixCraft AI contact, support email, customer service, help, PixCraft support" />
        <link rel="canonical" href="https://pixcraftai.com/docs/contact" />
        <meta property="og:title" content="Contact Us - PixCraft AI Support" />
        <meta property="og:description" content="Get help and support from the PixCraft AI team." />
        <meta property="og:type" content="article" />
      </Helmet>

      <article className="max-w-4xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">Contact Us</span>
        </nav>

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-2 text-primary mb-4">
            <Mail className="h-5 w-5" />
            <span className="text-sm font-medium uppercase tracking-wide">Support</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Have questions or need assistance? We're here to help. Reach out to our team 
            and we'll get back to you as soon as possible.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground mt-4">
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              Response within 24-48 hours
            </span>
          </div>
        </header>

        {/* Main Email Contact */}
        <Card className="border-2 border-primary/30 bg-primary/5 mb-12">
          <CardContent className="p-8 text-center">
            <div className="p-4 bg-primary/10 rounded-full inline-block mb-6">
              <Mail className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Email Us
            </h2>
            <a 
              href="mailto:pixcraftai1@gmail.com" 
              className="text-2xl md:text-3xl font-bold text-primary hover:underline"
            >
              pixcraftai1@gmail.com
            </a>
            <p className="text-muted-foreground mt-4 max-w-md mx-auto">
              For all inquiries, questions, and support requests, please email us directly.
            </p>
          </CardContent>
        </Card>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">For Product-Related Questions</h2>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <MessageSquare className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground mb-4">
                  If you have questions about using PixCraft AI features, need help with image generation, 
                  or want tips on getting the best results, email us at:
                </p>
                <a 
                  href="mailto:pixcraftai1@gmail.com" 
                  className="text-primary font-semibold hover:underline"
                >
                  pixcraftai1@gmail.com
                </a>
                <p className="text-muted-foreground text-sm mt-4">
                  Please include details about your question and any relevant screenshots to help us 
                  assist you faster.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">For Billing and Subscription Inquiries</h2>
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <CreditCard className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground mb-4">
                  If you have a problem with your account, need assistance with payment-related issues, 
                  or have questions about your subscription plan, please send us an email at:
                </p>
                <a 
                  href="mailto:pixcraftai1@gmail.com" 
                  className="text-primary font-semibold hover:underline"
                >
                  pixcraftai1@gmail.com
                </a>
                <p className="text-muted-foreground text-sm mt-4">
                  We will get back to you as soon as possible. Please include your account email and 
                  any relevant transaction details.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">What to Include in Your Email</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">For Technical Issues</h3>
                <ul className="text-muted-foreground text-sm space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Description of the problem
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Steps to reproduce the issue
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Screenshots (if applicable)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Your browser and device info
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">For Billing Issues</h3>
                <ul className="text-muted-foreground text-sm space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Your account email address
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Your current subscription plan
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Transaction ID (if relevant)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full mt-1.5"></span>
                    Detailed description of the issue
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-6">Before You Contact Us</h2>
          <div className="bg-muted/30 border border-border rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <HelpCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground mb-4">
                  You might find answers to common questions in our documentation:
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button asChild variant="outline" size="sm">
                    <Link to="/docs/faq">FAQ</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/docs/quick-start">Quick Start Guide</Link>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <Link to="/docs/free-plan">Pricing Plans</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="bg-gradient-to-r from-primary/10 to-primary/5 border border-primary/20 rounded-xl p-8 text-center mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-4">We're Here to Help</h2>
          <p className="text-muted-foreground mb-6">
            Don't hesitate to reach out. We typically respond within 24-48 hours.
          </p>
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
            <a href="mailto:pixcraftai1@gmail.com">
              <Mail className="h-5 w-5 mr-2" />
              Send Email
            </a>
          </Button>
        </aside>

        {/* Navigation */}
        <div className="flex justify-between items-center py-8 border-t border-border">
          <Link
            to="/docs/api-overview"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            <div>
              <p className="text-xs text-muted-foreground">Previous</p>
              <p className="font-medium">API Overview</p>
            </div>
          </Link>
          <Link
            to="/docs/faq"
            className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
          >
            <div>
              <p className="text-xs text-muted-foreground">Next</p>
              <p className="font-medium">FAQ</p>
            </div>
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </article>
    </DocsLayout>
  );
};

export default ContactPage;
