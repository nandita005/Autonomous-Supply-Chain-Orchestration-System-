export interface Agent {
  id: string;
  name: string;
  role: string;
  capabilities: string[];
  status: "active" | "warning" | "inactive";
  endpoint: string;
}

export const agents: Agent[] = [
  { id: "proc", name: "Procurement Agent", role: "Buyer", capabilities: ["Sourcing", "Negotiation", "Vendor Mgmt"], status: "active", endpoint: "https://agents.nanda.io/procurement" },
  { id: "supA", name: "Supplier A", role: "Primary Supplier", capabilities: ["Raw Materials", "Express Delivery"], status: "active", endpoint: "https://agents.nanda.io/supplier-a" },
  { id: "supB", name: "Supplier B", role: "Backup Supplier", capabilities: ["Raw Materials", "Bulk Orders"], status: "active", endpoint: "https://agents.nanda.io/supplier-b" },
  { id: "logi", name: "Logistics Agent", role: "Freight & Routing", capabilities: ["Route Optimization", "Tracking"], status: "active", endpoint: "https://agents.nanda.io/logistics" },
  { id: "comp", name: "Compliance Agent", role: "Policy & Audit", capabilities: ["ESG Verification", "Customs"], status: "active", endpoint: "https://agents.nanda.io/compliance" },
];

export interface GraphNode {
  id: string;
  label: string;
  x: number;
  y: number;
  type: "supplier" | "port" | "warehouse" | "manufacturer";
}

export interface GraphEdge {
  from: string;
  to: string;
  cost: string;
  time: string;
  risk: string;
}

export const graphNodes: GraphNode[] = [
  { id: "supA", label: "Supplier A", x: 80, y: 60, type: "supplier" },
  { id: "supB", label: "Supplier B", x: 80, y: 200, type: "supplier" },
  { id: "port1", label: "Port 1", x: 280, y: 60, type: "port" },
  { id: "port2", label: "Port 2", x: 280, y: 200, type: "port" },
  { id: "warehouse", label: "Warehouse", x: 480, y: 130, type: "warehouse" },
  { id: "mfg", label: "Manufacturer", x: 660, y: 130, type: "manufacturer" },
];

export const graphEdges: GraphEdge[] = [
  { from: "supA", to: "port1", cost: "$1.2k", time: "3d", risk: "Low" },
  { from: "supA", to: "port2", cost: "$1.5k", time: "4d", risk: "Low" },
  { from: "supB", to: "port2", cost: "$1.4k", time: "3d", risk: "Low" },
  { from: "port1", to: "warehouse", cost: "$800", time: "5d", risk: "Med" },
  { from: "port2", to: "warehouse", cost: "$900", time: "4d", risk: "Low" },
  { from: "warehouse", to: "mfg", cost: "$400", time: "1d", risk: "Low" },
];

// Normal path: supA → port1 → warehouse → mfg
export const normalPath = ["supA", "port1", "warehouse", "mfg"];
// Disrupted path: supB → port2 → warehouse → mfg
export const disruptedPath = ["supB", "port2", "warehouse", "mfg"];

export interface TimelineMessage {
  from: string;
  to: string;
  message: string;
  phase: "normal" | "disruption";
}

export const timelineMessages: TimelineMessage[] = [
  { from: "Procurement", to: "Registry", message: "Discover available suppliers", phase: "normal" },
  { from: "Procurement", to: "Supplier A", message: "Request quote for raw materials", phase: "normal" },
  { from: "Supplier A", to: "Procurement", message: "Quote: $12k, Lead time: 8 days", phase: "normal" },
  { from: "Procurement", to: "Logistics", message: "Request optimal shipping route", phase: "normal" },
  { from: "Logistics", to: "Procurement", message: "Route via Port 1 — cost $2k, ETA 9 days", phase: "normal" },
  { from: "Compliance", to: "All Agents", message: "ESG & customs policy validated ✓", phase: "normal" },
  { from: "System", to: "All Agents", message: "⚠ DISRUPTION: Port 1 closed due to congestion", phase: "disruption" },
  { from: "Logistics", to: "Procurement", message: "Re-routing via Port 2 — cost $2.3k, ETA 8 days", phase: "disruption" },
  { from: "Procurement", to: "Supplier B", message: "Activate backup — request quote", phase: "disruption" },
  { from: "Supplier B", to: "Procurement", message: "Quote: $13.5k, Lead time: 6 days", phase: "disruption" },
  { from: "Compliance", to: "All Agents", message: "Re-verified ESG compliance for new route ✓", phase: "disruption" },
];

export const normalExplanation = {
  title: "Current Optimal Plan",
  points: [
    { label: "Supplier A", text: "selected as primary — lowest cost at $12k with 8-day lead time." },
    { label: "Port 1", text: "chosen for shipping — direct route with lowest risk score." },
    { label: "Compliance", text: "all ESG and customs policies validated for this route." },
  ],
};

export const disruptedExplanation = {
  title: "Adapted Recovery Plan",
  points: [
    { label: "Supplier B", text: "activated because Supplier A's route through Port 1 is no longer viable." },
    { label: "Port 2", text: "selected as alternate — lower risk score after Port 1 closure, 1 day faster." },
    { label: "Compliance", text: "re-verified ESG policy for new supplier and shipping lane ✓." },
  ],
};

export const normalMetrics = { cost: "$14,200", delivery: "9 days", risk: "Low", agents: 5 };
export const disruptedMetrics = { cost: "$16,200", delivery: "8 days", risk: "Medium", agents: 5 };
