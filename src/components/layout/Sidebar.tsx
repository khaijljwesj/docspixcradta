import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  Rocket, 
  HelpCircle, 
  BookOpen, 
  Palette, 
  Settings, 
  Target, 
  Wrench, 
  Code, 
  CreditCard, 
  Phone,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Image,
  Wand2,
  Layers,
  Eraser,
  ZoomIn,
  RefreshCw,
  Users,
  FileCode,
  Key,
  Gauge,
  DollarSign,
  Building,
  MessageSquare,
  Bug,
  Lightbulb
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

interface NavItem {
  title: string;
  href?: string;
  icon: React.ReactNode;
  items?: { title: string; href: string }[];
}

const navSections: { title?: string; items: NavItem[] }[] = [
  {
    items: [
      { title: "Welcome to PixCraft AI", href: "/", icon: <Home className="h-4 w-4" /> },
      { title: "Quick Start Guide", href: "/docs/quick-start", icon: <Rocket className="h-4 w-4" /> },
      { title: "Frequently Asked Questions", href: "/docs/faq", icon: <HelpCircle className="h-4 w-4" /> },
    ],
  },
  {
    title: "GETTING STARTED",
    items: [
      {
        title: "Getting Started",
        icon: <BookOpen className="h-4 w-4" />,
        items: [
          { title: "Installation & Setup", href: "/docs/installation" },
          { title: "First Image Generation", href: "/docs/first-generation" },
          { title: "Account Settings", href: "/docs/account-settings" },
          { title: "UI Overview", href: "/docs/ui-overview" },
        ],
      },
    ],
  },
  {
    title: "USING PIXCRAFT",
    items: [
      {
        title: "Core Features",
        icon: <Palette className="h-4 w-4" />,
        items: [
          { title: "Text-to-Image Generation", href: "/docs/text-to-image" },
          { title: "Image-to-Image", href: "/docs/image-to-image" },
          { title: "Style Transfer", href: "/docs/style-transfer" },
          { title: "Inpainting & Outpainting", href: "/docs/inpainting" },
          { title: "Background Removal", href: "/docs/background-removal" },
          { title: "Batch Generation", href: "/docs/batch-generation" },
        ],
      },
      {
        title: "Generation Settings",
        icon: <Settings className="h-4 w-4" />,
        items: [
          { title: "Aspect Ratios", href: "/docs/aspect-ratios" },
          { title: "Models", href: "/docs/models" },
          { title: "Advanced Parameters", href: "/docs/advanced-params" },
          { title: "Negative Prompts", href: "/docs/negative-prompts" },
          { title: "Seed Control", href: "/docs/seed-control" },
        ],
      },
      {
        title: "Prompt Engineering",
        icon: <Target className="h-4 w-4" />,
        items: [
          { title: "Writing Effective Prompts", href: "/docs/effective-prompts" },
          { title: "Prompt Examples Gallery", href: "/docs/prompt-gallery" },
          { title: "Magic Prompt Feature", href: "/docs/magic-prompt" },
          { title: "Style Keywords", href: "/docs/style-keywords" },
        ],
      },
      {
        title: "Tools & Features",
        icon: <Wrench className="h-4 w-4" />,
        items: [
          { title: "Canvas Editor", href: "/docs/canvas-editor" },
          { title: "Image Upscaling", href: "/docs/upscaling" },
          { title: "Remix & Variations", href: "/docs/remix" },
          { title: "Community Sharing", href: "/docs/community" },
        ],
      },
    ],
  },
  {
    title: "PLANS AND PRICING",
    items: [
      {
        title: "Plans & Pricing",
        icon: <CreditCard className="h-4 w-4" />,
        items: [
          { title: "Free Plan", href: "/docs/free-plan" },
          { title: "Pro Plan", href: "/docs/pro-plan" },
          { title: "Team Plan", href: "/docs/team-plan" },
          { title: "Enterprise", href: "/docs/enterprise" },
        ],
      },
      {
        title: "API Reference",
        icon: <Code className="h-4 w-4" />,
        items: [
          { title: "API Overview", href: "/docs/api-overview" },
          { title: "Authentication", href: "/docs/api-auth" },
          { title: "Endpoints", href: "/docs/api-endpoints" },
          { title: "Rate Limits", href: "/docs/rate-limits" },
          { title: "Code Examples", href: "/docs/code-examples" },
        ],
      },
    ],
  },
  {
    title: "SUPPORT",
    items: [
      { title: "Contact Us", href: "/docs/contact", icon: <Phone className="h-4 w-4" /> },
      { title: "Report Issues", href: "/docs/report-issues", icon: <Bug className="h-4 w-4" /> },
      { title: "Feature Requests", href: "/docs/feature-requests", icon: <Lightbulb className="h-4 w-4" /> },
    ],
  },
];

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(["Core Features", "Getting Started"]);

  const toggleExpand = (title: string) => {
    setExpandedItems((prev) =>
      prev.includes(title) ? prev.filter((t) => t !== title) : [...prev, title]
    );
  };

  const isActive = (href: string) => location.pathname === href;

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:sticky top-16 left-0 z-40 h-[calc(100vh-4rem)] w-72 bg-sidebar border-r border-border overflow-y-auto scrollbar-thin transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <nav className="p-4 space-y-6">
          {navSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {section.title && (
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-3">
                  {section.title}
                </h3>
              )}
              <ul className="space-y-1">
                {section.items.map((item) => (
                  <li key={item.title}>
                    {item.href ? (
                      <Link
                        to={item.href}
                        className={cn("sidebar-link", isActive(item.href) && "active")}
                        onClick={onClose}
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </Link>
                    ) : item.items ? (
                      <div>
                        <button
                          onClick={() => toggleExpand(item.title)}
                          className="sidebar-link w-full justify-between group"
                        >
                          <span className="flex items-center gap-3">
                            {item.icon}
                            <span>{item.title}</span>
                          </span>
                          {expandedItems.includes(item.title) ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </button>
                        {expandedItems.includes(item.title) && (
                          <ul className="ml-6 mt-1 space-y-1 border-l border-border pl-3 animate-fade-in">
                            {item.items.map((subItem) => (
                              <li key={subItem.href}>
                                <Link
                                  to={subItem.href}
                                  className={cn(
                                    "block py-1.5 px-3 text-sm text-muted-foreground hover:text-foreground transition-colors",
                                    isActive(subItem.href) && "text-primary font-medium"
                                  )}
                                  onClick={onClose}
                                >
                                  {subItem.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border mt-4">
          <div className="glass-card p-3 rounded-lg">
            <p className="text-xs text-muted-foreground">
              Powered by <span className="gradient-text font-semibold">PixCraft AI</span>
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
