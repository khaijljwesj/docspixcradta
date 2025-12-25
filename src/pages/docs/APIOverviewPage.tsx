import { Link } from "react-router-dom";
import { ChevronRight, Clock, ThumbsUp, ThumbsDown, ArrowLeft, ArrowRight, Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DocsLayout from "@/components/layout/DocsLayout";
import TableOfContents from "@/components/layout/TableOfContents";
import Callout from "@/components/docs/Callout";
import CodeBlock from "@/components/docs/CodeBlock";

const tocItems = [
  { id: "overview", title: "Overview", level: 2 },
  { id: "authentication", title: "Authentication", level: 2 },
  { id: "base-url", title: "Base URL", level: 2 },
  { id: "generate-image", title: "Generate Image Endpoint", level: 2 },
  { id: "request-parameters", title: "Request Parameters", level: 3 },
  { id: "response-format", title: "Response Format", level: 3 },
  { id: "code-examples", title: "Code Examples", level: 2 },
  { id: "rate-limits", title: "Rate Limits", level: 2 },
];

const pythonCode = `import requests

API_KEY = "your-api-key-here"
BASE_URL = "https://api.pixcraftai.com/v1"

def generate_image(prompt, aspect_ratio="1:1", model="realistic"):
    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "prompt": prompt,
        "aspect_ratio": aspect_ratio,
        "model": model,
        "magic_prompt": True
    }
    
    response = requests.post(
        f"{BASE_URL}/generate",
        headers=headers,
        json=payload
    )
    
    return response.json()

# Example usage
result = generate_image(
    prompt="A serene mountain lake at sunset, photorealistic",
    aspect_ratio="16:9"
)
print(result["image_url"])`;

const javascriptCode = `const API_KEY = "your-api-key-here";
const BASE_URL = "https://api.pixcraftai.com/v1";

async function generateImage(prompt, options = {}) {
  const response = await fetch(\`\${BASE_URL}/generate\`, {
    method: "POST",
    headers: {
      "Authorization": \`Bearer \${API_KEY}\`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      prompt,
      aspect_ratio: options.aspectRatio || "1:1",
      model: options.model || "realistic",
      magic_prompt: options.magicPrompt ?? true
    })
  });
  
  return response.json();
}

// Example usage
const result = await generateImage(
  "A serene mountain lake at sunset, photorealistic",
  { aspectRatio: "16:9" }
);
console.log(result.image_url);`;

const curlCode = `curl -X POST https://api.pixcraftai.com/v1/generate \\
  -H "Authorization: Bearer your-api-key-here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "prompt": "A serene mountain lake at sunset, photorealistic",
    "aspect_ratio": "16:9",
    "model": "realistic",
    "magic_prompt": true
  }'`;

const APIOverviewPage = () => {
  return (
    <DocsLayout>
      <div className="flex">
        <article className="flex-1 min-w-0 px-6 py-8 max-w-4xl mx-auto xl:mx-0 xl:max-w-none xl:pr-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">API Overview</span>
          </nav>

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4">API Overview</h1>
            <p className="text-lg text-muted-foreground mb-4">
              Integrate PixCraft AI's powerful image generation capabilities into your applications with our RESTful API.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                10 min read
              </span>
              <span>Last updated: December 2025</span>
            </div>
          </div>

          {/* Content */}
          <div className="prose prose-invert max-w-none">
            <section id="overview" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Overview</h2>
              <p className="text-muted-foreground mb-4">
                The PixCraft AI API provides programmatic access to all our image generation features. 
                Build AI-powered applications, automate workflows, or integrate AI images into your products.
              </p>
              
              <div className="grid sm:grid-cols-3 gap-4 my-6">
                <div className="p-4 rounded-lg border border-border bg-card">
                  <p className="text-2xl font-bold text-primary">99.9%</p>
                  <p className="text-sm text-muted-foreground">Uptime SLA</p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <p className="text-2xl font-bold text-primary">&lt;3s</p>
                  <p className="text-sm text-muted-foreground">Avg. Response Time</p>
                </div>
                <div className="p-4 rounded-lg border border-border bg-card">
                  <p className="text-2xl font-bold text-primary">10M+</p>
                  <p className="text-sm text-muted-foreground">API Calls/Month</p>
                </div>
              </div>
            </section>

            <section id="authentication" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Authentication</h2>
              <p className="text-muted-foreground mb-4">
                All API requests require authentication using a Bearer token. Include your API key in the Authorization header:
              </p>
              
              <CodeBlock
                code={`Authorization: Bearer your-api-key-here`}
                language="http"
                filename="Authorization Header"
              />

              <Callout type="warning" title="Keep Your API Key Secure">
                <p>Never expose your API key in client-side code or public repositories. Use environment variables and server-side requests.</p>
              </Callout>
            </section>

            <section id="base-url" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Base URL</h2>
              <p className="text-muted-foreground mb-4">
                All API requests should be made to:
              </p>
              
              <CodeBlock
                code={`https://api.pixcraftai.com/v1`}
                language="text"
              />
            </section>

            <section id="generate-image" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Generate Image Endpoint</h2>
              <p className="text-muted-foreground mb-4">
                The main endpoint for generating images from text prompts.
              </p>
              
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-md bg-success/20 text-success font-mono text-sm font-semibold">
                  POST
                </span>
                <code className="text-foreground">/generate</code>
              </div>

              <div id="request-parameters" className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Request Parameters</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Parameter</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Type</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Required</th>
                        <th className="text-left py-3 px-4 text-foreground font-semibold">Description</th>
                      </tr>
                    </thead>
                    <tbody className="text-muted-foreground">
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4"><code className="text-primary">prompt</code></td>
                        <td className="py-3 px-4">string</td>
                        <td className="py-3 px-4">Yes</td>
                        <td className="py-3 px-4">Text description of the image to generate</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4"><code className="text-primary">aspect_ratio</code></td>
                        <td className="py-3 px-4">string</td>
                        <td className="py-3 px-4">No</td>
                        <td className="py-3 px-4">Image ratio (1:1, 16:9, 9:16, etc.)</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4"><code className="text-primary">model</code></td>
                        <td className="py-3 px-4">string</td>
                        <td className="py-3 px-4">No</td>
                        <td className="py-3 px-4">Model to use (realistic, anime, 3d, artistic)</td>
                      </tr>
                      <tr className="border-b border-border/50">
                        <td className="py-3 px-4"><code className="text-primary">magic_prompt</code></td>
                        <td className="py-3 px-4">boolean</td>
                        <td className="py-3 px-4">No</td>
                        <td className="py-3 px-4">Enable AI prompt enhancement</td>
                      </tr>
                      <tr>
                        <td className="py-3 px-4"><code className="text-primary">seed</code></td>
                        <td className="py-3 px-4">integer</td>
                        <td className="py-3 px-4">No</td>
                        <td className="py-3 px-4">Random seed for reproducibility</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div id="response-format" className="mb-8">
                <h3 className="text-xl font-semibold text-foreground mb-4">Response Format</h3>
                
                <CodeBlock
                  code={`{
  "id": "gen_abc123xyz",
  "status": "completed",
  "image_url": "https://cdn.pixcraftai.com/images/gen_abc123xyz.png",
  "prompt": "A serene mountain lake at sunset",
  "enhanced_prompt": "A serene mountain lake at sunset, golden hour lighting...",
  "model": "realistic",
  "aspect_ratio": "16:9",
  "seed": 42,
  "created_at": "2025-12-25T10:30:00Z"
}`}
                  language="json"
                  filename="Response"
                  showLineNumbers
                />
              </div>
            </section>

            <section id="code-examples" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Code Examples</h2>
              
              <Tabs defaultValue="python" className="w-full">
                <TabsList className="bg-muted/50 mb-4">
                  <TabsTrigger value="python">Python</TabsTrigger>
                  <TabsTrigger value="javascript">JavaScript</TabsTrigger>
                  <TabsTrigger value="curl">cURL</TabsTrigger>
                </TabsList>
                
                <TabsContent value="python">
                  <CodeBlock code={pythonCode} language="python" filename="generate.py" showLineNumbers />
                </TabsContent>
                
                <TabsContent value="javascript">
                  <CodeBlock code={javascriptCode} language="javascript" filename="generate.js" showLineNumbers />
                </TabsContent>
                
                <TabsContent value="curl">
                  <CodeBlock code={curlCode} language="bash" filename="Terminal" />
                </TabsContent>
              </Tabs>
            </section>

            <section id="rate-limits" className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Rate Limits</h2>
              <p className="text-muted-foreground mb-4">
                API rate limits vary by plan:
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Plan</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Requests/Minute</th>
                      <th className="text-left py-3 px-4 text-foreground font-semibold">Requests/Day</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4">Pro</td>
                      <td className="py-3 px-4">60</td>
                      <td className="py-3 px-4">10,000</td>
                    </tr>
                    <tr className="border-b border-border/50">
                      <td className="py-3 px-4">Team</td>
                      <td className="py-3 px-4">200</td>
                      <td className="py-3 px-4">50,000</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4">Enterprise</td>
                      <td className="py-3 px-4">Custom</td>
                      <td className="py-3 px-4">Unlimited</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <Callout type="info" title="Rate Limit Headers">
                <p>Every API response includes rate limit headers: X-RateLimit-Limit, X-RateLimit-Remaining, and X-RateLimit-Reset.</p>
              </Callout>
            </section>
          </div>

          {/* Feedback */}
          <div className="flex items-center gap-4 py-6 border-t border-border">
            <span className="text-sm text-muted-foreground">Was this helpful?</span>
            <Button variant="outline" size="sm" className="gap-2">
              <ThumbsUp className="h-4 w-4" /> Yes
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <ThumbsDown className="h-4 w-4" /> No
            </Button>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center py-8 border-t border-border">
            <Link
              to="/docs/faq"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
              <div>
                <p className="text-xs text-muted-foreground">Previous</p>
                <p className="font-medium">FAQ</p>
              </div>
            </Link>
            <Link
              to="/docs/api-auth"
              className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
            >
              <div>
                <p className="text-xs text-muted-foreground">Next</p>
                <p className="font-medium">Authentication</p>
              </div>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </article>

        {/* Table of Contents */}
        <TableOfContents items={tocItems} />
      </div>
    </DocsLayout>
  );
};

export default APIOverviewPage;
