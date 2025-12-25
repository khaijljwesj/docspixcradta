import { useState, useEffect, useMemo } from "react";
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
  Bug,
  Lightbulb,
  Sparkles,
  FileText,
  Camera,
  Brain,
  Image,
  Video,
  Volume2,
  Maximize,
  Eraser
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
    title: "SERVICES",
    items: [
      {
        title: "AI Services",
        icon: <Sparkles className="h-4 w-4" />,
        items: [
          { title: "Metadata Generation", href: "/services/metadata-generation" },
          { title: "AI Prompt Generator", href: "/services/ai-prompt-generator" },
          { title: "Image2Prompt Generator", href: "/services/image2prompt" },
          { title: "AI Humanizer", href: "/services/ai-humanizer" },
          { title: "Image Generator", href: "/services/image-generator" },
          { title: "Video Generator", href: "/services/video-generator" },
          { title: "AI Speech Generator", href: "/services/ai-speech-generator" },
          { title: "Image Upscaler", href: "/services/image-upscaler" },
          { title: "Background Remover", href: "/services/background-remover" },
        ],
      },
    ],
  },
  {
    title: "API & PRICING",
    items: [
      {
        title: "Plans & Pricing",
        icon: <CreditCard className="h-4 w-4" />,
        items: [
          { title: "Free Plan", href: "/docs/free-plan" },
          { title: "Basic Plan ($3/mo)", href: "/docs/basic-plan" },
          { title: "Premium Plan ($5/mo)", href: "/docs/premium-plan" },
          { title: "Pro Plan ($8/mo)", href: "/docs/pro-plan" },
        ],
      },
      {
        title: "API Reference",
        icon: <Code className="h-4 w-4" />,
        items: [
          { title: "API Overview", href: "/docs/api-overview" },
        ],
      },
    ],
  },
  {
    title: "SUPPORT",
    items: [
      { title: "Contact Us", href: "/docs/contact", icon: <Phone className="h-4 w-4" /> },
    ],
  },
];

// Helper function to find which parent section contains the current route
const findParentSection = (pathname: string): string[] => {
  const expanded: string[] = [];
  navSections.forEach((section) => {
    section.items.forEach((item) => {
      if (item.items) {
        const hasActiveChild = item.items.some((subItem) => subItem.href === pathname);
        if (hasActiveChild) {
          expanded.push(item.title);
        }
      }
    });
  });
  return expanded;
};

const Sidebar = ({ open, onClose }: SidebarProps) => {
  const location = useLocation();
  
  // Get sections that should be expanded based on current route
  const activeParentSections = useMemo(() => findParentSection(location.pathname), [location.pathname]);
  
  // Initialize with active sections expanded
  const [expandedItems, setExpandedItems] = useState<string[]>(() => {
    const initial = findParentSection(location.pathname);
    return initial.length > 0 ? initial : ["Core Features", "Getting Started"];
  });

  // Keep parent sections expanded when route changes
  useEffect(() => {
    if (activeParentSections.length > 0) {
      setExpandedItems((prev) => {
        const newExpanded = [...prev];
        activeParentSections.forEach((section) => {
          if (!newExpanded.includes(section)) {
            newExpanded.push(section);
          }
        });
        return newExpanded;
      });
    }
  }, [activeParentSections]);

  const toggleExpand = (title: string, event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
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
          "fixed lg:sticky top-14 left-0 z-40 h-[calc(100vh-3.5rem)] w-72 bg-background border-r border-border overflow-y-auto scrollbar-thin transition-transform duration-300",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <nav className="p-4 space-y-4">
          {navSections.map((section, sectionIndex) => (
            <div key={sectionIndex}>
              {section.title && (
                <h3 className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-3 px-3">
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
                        <span className="text-foreground/60">{item.icon}</span>
                        <span className="text-sm">{item.title}</span>
                      </Link>
                    ) : item.items ? (
                      <div>
                        <button
                          onClick={(e) => toggleExpand(item.title, e)}
                          className="sidebar-link w-full justify-between"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-foreground/60">{item.icon}</span>
                            <span className="text-sm">{item.title}</span>
                          </span>
                          {expandedItems.includes(item.title) ? (
                            <ChevronDown className="h-4 w-4 text-foreground/50" />
                          ) : (
                            <ChevronRight className="h-4 w-4 text-foreground/50" />
                          )}
                        </button>
                        {expandedItems.includes(item.title) && (
                          <ul className="ml-7 mt-1 space-y-0.5 border-l border-border pl-3 animate-fade-in">
                            {item.items.map((subItem) => (
                              <li key={subItem.href}>
                                <Link
                                  to={subItem.href}
                                  className={cn(
                                    "block py-1.5 px-3 text-sm text-foreground/70 hover:text-foreground transition-colors",
                                    isActive(subItem.href) && "text-foreground bg-muted rounded"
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
      </aside>
    </>
  );
};

export default Sidebar;
