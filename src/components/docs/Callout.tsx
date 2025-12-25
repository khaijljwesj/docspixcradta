import { Info, AlertTriangle, CheckCircle, XCircle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

type CalloutType = "info" | "warning" | "success" | "error" | "tip";

interface CalloutProps {
  type?: CalloutType;
  title?: string;
  children: React.ReactNode;
}

const calloutConfig = {
  info: {
    icon: Info,
    className: "bg-info/10 border-info/50 text-info",
    iconClassName: "text-info",
  },
  warning: {
    icon: AlertTriangle,
    className: "bg-warning/10 border-warning/50 text-warning",
    iconClassName: "text-warning",
  },
  success: {
    icon: CheckCircle,
    className: "bg-success/10 border-success/50 text-success",
    iconClassName: "text-success",
  },
  error: {
    icon: XCircle,
    className: "bg-destructive/10 border-destructive/50 text-destructive",
    iconClassName: "text-destructive",
  },
  tip: {
    icon: Lightbulb,
    className: "bg-secondary/10 border-secondary/50 text-secondary",
    iconClassName: "text-secondary",
  },
};

const Callout = ({ type = "info", title, children }: CalloutProps) => {
  const config = calloutConfig[type];
  const Icon = config.icon;

  return (
    <div className={cn("callout rounded-lg p-4 my-4", config.className)}>
      <div className="flex gap-3">
        <Icon className={cn("h-5 w-5 shrink-0 mt-0.5", config.iconClassName)} />
        <div className="flex-1 text-foreground">
          {title && <p className="font-semibold mb-1">{title}</p>}
          <div className="text-sm text-muted-foreground [&>p]:leading-relaxed">{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Callout;
