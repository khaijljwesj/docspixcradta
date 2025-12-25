import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  title: string;
  description: string;
  href: string;
  icon?: React.ReactNode;
  image?: string;
  gradient?: boolean;
}

const FeatureCard = ({ title, description, href, icon, image, gradient }: FeatureCardProps) => {
  return (
    <Link
      to={href}
      className={cn(
        "group block p-6 rounded-xl border border-border bg-card hover-glow transition-all duration-300",
        gradient && "gradient-border"
      )}
    >
      {image && (
        <div className="relative h-40 mb-4 rounded-lg overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      )}
      
      {icon && !image && (
        <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4 group-hover:glow-effect transition-all">
          {icon}
        </div>
      )}

      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:gradient-text transition-all">
        {title}
      </h3>
      
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {description}
      </p>

      <span className="inline-flex items-center gap-1 text-sm text-primary font-medium group-hover:gap-2 transition-all">
        Learn more <ArrowRight className="h-4 w-4" />
      </span>
    </Link>
  );
};

export default FeatureCard;
