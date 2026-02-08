import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getStatus, setStatus } from "@/api/client";
import { Button } from "@/components/ui/button";
import { Zap, RotateCcw } from "lucide-react";
import HeaderBar from "@/components/dashboard/HeaderBar";
import AgentRegistry from "@/components/dashboard/AgentRegistry";
import SupplyGraph from "@/components/dashboard/SupplyGraph";
import CoordinationTimeline from "@/components/dashboard/CoordinationTimeline";
import TransparencyPanel from "@/components/dashboard/TransparencyPanel";
import MetricsBar from "@/components/dashboard/MetricsBar";

const Index = () => {
  const queryClient = useQueryClient();

  const { data: status } = useQuery({
    queryKey: ['status'],
    queryFn: getStatus
  });

  const isDisrupted = status?.disrupted ?? false;

  const mutation = useMutation({
    mutationFn: setStatus,
    onSuccess: () => {
      queryClient.invalidateQueries();
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <HeaderBar isDisrupted={isDisrupted} />

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Controls */}
        <div className="flex justify-center gap-3">
          {!isDisrupted ? (
            <Button onClick={() => mutation.mutate(true)} className="gap-2 bg-destructive hover:bg-destructive/90" disabled={mutation.isPending}>
              <Zap size={16} /> Simulate Disruption
            </Button>
          ) : (
            <Button onClick={() => mutation.mutate(false)} variant="outline" className="gap-2" disabled={mutation.isPending}>
              <RotateCcw size={16} /> Reset System
            </Button>
          )}
        </div>

        {/* Section 1 — Agent Registry */}
        <AgentRegistry />

        {/* Section 2 — Supply Graph */}
        <SupplyGraph isDisrupted={isDisrupted} />

        {/* Section 3 & 4 — Timeline + Transparency side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CoordinationTimeline isDisrupted={isDisrupted} />
          <TransparencyPanel isDisrupted={isDisrupted} />
        </div>

        {/* Section 5 — Metrics */}
        <MetricsBar isDisrupted={isDisrupted} />
      </main>
    </div>
  );
};

export default Index;
