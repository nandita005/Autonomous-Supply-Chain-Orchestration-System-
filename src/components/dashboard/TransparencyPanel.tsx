import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getExplanation } from "@/api/client";
import { normalExplanation } from "@/data/mockData";
import { Lightbulb } from "lucide-react";

interface TransparencyPanelProps {
  isDisrupted: boolean;
}

const TransparencyPanel = ({ isDisrupted }: TransparencyPanelProps) => {
  const { data = normalExplanation } = useQuery({
    queryKey: ['explanation', isDisrupted],
    queryFn: getExplanation
  });

  return (
    <Card className="border-secondary/30 bg-accent/30 h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-primary">
          <Lightbulb size={20} className="text-secondary" /> Why This Decision?
        </CardTitle>
        <p className="text-xs text-muted-foreground">{data.title}</p>
      </CardHeader>
      <CardContent className="space-y-3">
        {data.points.map((p, i) => (
          <div key={i} className="transition-all duration-500">
            <p className="text-sm leading-relaxed">
              <span className="font-semibold text-secondary">{p.label}</span>{" "}
              <span className="text-foreground">{p.text}</span>
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default TransparencyPanel;
