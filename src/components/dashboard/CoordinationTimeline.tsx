import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getTimeline } from "@/api/client";
import { TimelineMessage } from "@/data/mockData";
import { MessageSquare, AlertTriangle } from "lucide-react";

interface CoordinationTimelineProps {
  isDisrupted: boolean;
}

const CoordinationTimeline = ({ isDisrupted }: CoordinationTimelineProps) => {
  const { data: messages = [] } = useQuery({
    queryKey: ['timeline', isDisrupted],
    queryFn: getTimeline
  });

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-primary">
          <MessageSquare size={20} /> Coordination Cascade
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-0">
        <div className="relative pl-6 space-y-3">
          <div className="absolute left-2 top-1 bottom-1 w-px bg-border" />
          {messages.map((msg, i) => {
            const isDisruptionStart = msg.phase === "disruption" && (i === 0 || messages[i - 1].phase === "normal");
            return (
              <div key={i}>
                {isDisruptionStart && (
                  <div className="flex items-center gap-2 -ml-6 mb-3 mt-1">
                    <div className="h-px flex-1 bg-destructive/30" />
                    <span className="text-[10px] font-semibold text-destructive flex items-center gap-1">
                      <AlertTriangle size={10} /> DISRUPTION EVENT
                    </span>
                    <div className="h-px flex-1 bg-destructive/30" />
                  </div>
                )}
                <div
                  className={`relative transition-all duration-500 ${msg.phase === "disruption" ? "animate-fade-in" : ""
                    }`}
                  style={{ animationDelay: msg.phase === "disruption" ? `${(i - 6) * 150}ms` : "0ms" }}
                >
                  <div
                    className={`absolute -left-[18px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-card ${msg.phase === "disruption" ? "bg-destructive" : "bg-secondary"
                      }`}
                  />
                  <p className="text-xs">
                    <span className="font-semibold text-primary">{msg.from}</span>
                    <span className="text-muted-foreground"> → </span>
                    <span className="font-semibold text-primary">{msg.to}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{msg.message}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default CoordinationTimeline;
