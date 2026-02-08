import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getMetrics } from "@/api/client";
// Keep default metrics for initial render or error state to avoid crashes
import { normalMetrics } from "@/data/mockData";
import { DollarSign, Clock, ShieldAlert, Users } from "lucide-react";

interface MetricsBarProps {
  isDisrupted: boolean;
}

const MetricsBar = ({ isDisrupted }: MetricsBarProps) => {
  const { data: m = normalMetrics } = useQuery({
    queryKey: ['metrics', isDisrupted],
    queryFn: getMetrics
  });

  const items = [
    { label: "Total Cost", value: m.cost, icon: <DollarSign size={18} /> },
    { label: "Est. Delivery", value: m.delivery, icon: <Clock size={18} /> },
    { label: "Risk Score", value: m.risk, icon: <ShieldAlert size={18} />, highlight: isDisrupted },
    { label: "Active Agents", value: m.agents, icon: <Users size={18} /> },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map((item) => (
        <Card key={item.label}>
          <CardContent className="p-4 flex items-center gap-3">
            <div className={`p-2 rounded-lg ${item.highlight ? "bg-warning/15 text-warning" : "bg-accent text-secondary"}`}>
              {item.icon}
            </div>
            <div>
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className={`text-lg font-bold transition-all duration-500 ${item.highlight ? "text-warning" : "text-foreground"}`}>
                {item.value}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MetricsBar;
