import { Link } from "react-router-dom";
import { Home, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <div className="text-center max-w-md animate-fade-in">
        <h1 className="text-8xl font-bold gradient-text mb-4">404</h1>
        <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-6 glow-effect">
          <Sparkles className="h-10 w-10 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-3">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-gradient-primary text-primary-foreground">
            <Link to="/"><Home className="mr-2 h-4 w-4" />Back to Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/docs/quick-start">Quick Start<ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
