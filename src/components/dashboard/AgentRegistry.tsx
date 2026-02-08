import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { getAgents } from "@/api/client";
import { Agent } from "@/data/mockData";
import { Bot, Truck, ShieldCheck, Package, Users } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  proc: <Users size={20} />,
  supA: <Package size={20} />,
  supB: <Package size={20} />,
  logi: <Truck size={20} />,
  comp: <ShieldCheck size={20} />,
};

const AgentRegistry = () => {
  const { data: agents = [] } = useQuery({
    queryKey: ['agents'],
    queryFn: getAgents
  });

  return (
    <section>
      <h2 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
        <Bot size={20} /> Agent Registry
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {agents.map((agent) => (
          <Card key={agent.id} className="relative overflow-hidden">
            <CardContent className="p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <div className="text-secondary">{iconMap[agent.id]}</div>
                <div>
                  <p className="font-semibold text-sm leading-tight">{agent.name}</p>
                  <p className="text-xs text-muted-foreground">{agent.role}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {agent.capabilities.map((c) => (
                  <Badge key={c} variant="secondary" className="text-[10px] px-1.5 py-0 bg-accent text-accent-foreground font-normal">
                    {c}
                  </Badge>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse-dot" />
                  Active
                </span>
                <span className="truncate max-w-[120px]" title={agent.endpoint}>{agent.endpoint.replace("https://", "")}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default AgentRegistry;
