import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import { getNodes, getEdges } from "@/api/client";
import { GraphNode, GraphEdge } from "@/data/mockData";
import { Network } from "lucide-react";

interface SupplyGraphProps {
  isDisrupted: boolean;
}

const nodeColors: Record<string, string> = {
  supplier: "hsl(var(--secondary))",
  port: "hsl(var(--primary))",
  warehouse: "hsl(var(--primary))",
  manufacturer: "hsl(var(--primary))",
  active: "hsl(var(--primary))", // Fallback
};

const SupplyGraph = ({ isDisrupted }: SupplyGraphProps) => {
  const [hoveredEdge, setHoveredEdge] = useState<string | null>(null);

  const { data: nodes = [] } = useQuery({
    queryKey: ['nodes'],
    queryFn: getNodes
  });

  const { data: edgesData } = useQuery({
    queryKey: ['edges', isDisrupted], // Refetch active path when disruption changes
    queryFn: getEdges
  });

  const activePath = edgesData?.path || [];
  const edges = edgesData?.edges || [];

  const isNodeOnPath = (id: string) => activePath.includes(id);
  const isDisruptedNode = (id: string) => isDisrupted && id === "port1";

  const isEdgeOnPath = (from: string, to: string) => {
    for (let i = 0; i < activePath.length - 1; i++) {
      if (activePath[i] === from && activePath[i + 1] === to) return true;
    }
    return false;
  };

  const getNodePos = (id: string) => {
    const n = nodes.find((n) => n.id === id);
    return n ? { x: n.x, y: n.y } : { x: 0, y: 0 };
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-lg flex items-center gap-2 text-primary">
          <Network size={20} /> Supply Graph Intelligence
        </CardTitle>
      </CardHeader>
      <CardContent>
        <svg viewBox="0 0 750 270" className="w-full h-auto">
          {/* edges */}
          {/* edges */}
          {edges.map((edge) => {
            const from = getNodePos(edge.from);
            const to = getNodePos(edge.to);
            const onPath = isEdgeOnPath(edge.from, edge.to);
            const edgeKey = `${edge.from}-${edge.to}`;
            const isHovered = hoveredEdge === edgeKey;
            const isDisruptedEdge = isDisrupted && (edge.from === "port1" || edge.to === "port1") && !isEdgeOnPath(edge.from, edge.to);

            return (
              <g key={edgeKey}>
                <line
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={
                    isDisruptedEdge ? "hsl(var(--destructive))" :
                      onPath ? "hsl(var(--success))" : "hsl(var(--border))"
                  }
                  strokeWidth={onPath ? 3 : 1.5}
                  strokeDasharray={isDisruptedEdge ? "6 4" : undefined}
                  className="transition-all duration-700"
                  strokeOpacity={isDisruptedEdge ? 0.5 : 1}
                />
                {/* hover target */}
                <line
                  x1={from.x} y1={from.y} x2={to.x} y2={to.y}
                  stroke="transparent" strokeWidth={16}
                  onMouseEnter={() => setHoveredEdge(edgeKey)}
                  onMouseLeave={() => setHoveredEdge(null)}
                  className="cursor-pointer"
                />
                {isHovered && (
                  <foreignObject
                    x={(from.x + to.x) / 2 - 50}
                    y={(from.y + to.y) / 2 - 36}
                    width={100} height={36}
                  >
                    <div className="bg-card border rounded-md px-2 py-1 text-[10px] text-center shadow-md">
                      <span className="font-semibold">{edge.cost}</span> · {edge.time} · {edge.risk}
                    </div>
                  </foreignObject>
                )}
              </g>
            );
          })}

          {/* nodes */}
          {nodes.map((node) => {
            const disrupted = isDisruptedNode(node.id);
            const onPath = isNodeOnPath(node.id);
            return (
              <g key={node.id}>
                <circle
                  cx={node.x} cy={node.y} r={22}
                  fill={disrupted ? "hsl(var(--destructive))" : onPath ? "hsl(var(--success))" : nodeColors[node.type] || nodeColors.active}
                  className="transition-all duration-700"
                  opacity={disrupted ? 0.8 : 1}
                />
                {disrupted && (
                  <line x1={node.x - 8} y1={node.y - 8} x2={node.x + 8} y2={node.y + 8} stroke="white" strokeWidth={2.5} />
                )}
                {disrupted && (
                  <line x1={node.x + 8} y1={node.y - 8} x2={node.x - 8} y2={node.y + 8} stroke="white" strokeWidth={2.5} />
                )}
                <text
                  x={node.x} y={node.y + 36}
                  textAnchor="middle"
                  className="text-[11px] fill-foreground font-medium"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </CardContent>
    </Card>
  );
};

export default SupplyGraph;
