import { Badge } from "@/components/ui/badge";
import { Activity, AlertTriangle } from "lucide-react";

interface HeaderBarProps {
  isDisrupted: boolean;
}

const HeaderBar = ({ isDisrupted }: HeaderBarProps) => (
  <header className="flex items-center justify-between px-8 py-5 border-b bg-card">
    <div>
      <h1 className="text-2xl font-bold text-primary tracking-tight">Self-Healing Supply Chain</h1>
      <p className="text-sm text-muted-foreground mt-0.5">NANDA-Native Internet of Agents</p>
    </div>
    <Badge
      className={`gap-1.5 px-3 py-1 text-sm transition-colors duration-500 ${
        isDisrupted
          ? "bg-warning text-warning-foreground"
          : "bg-success text-success-foreground"
      }`}
    >
      {isDisrupted ? <AlertTriangle size={14} /> : <Activity size={14} />}
      {isDisrupted ? "Disruption Detected" : "System Healthy"}
    </Badge>
  </header>
);

export default HeaderBar;
