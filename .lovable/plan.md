

# Self-Healing Supply Chain — Internet of Agents Dashboard

A single-page, presentation-ready visualization dashboard that tells the story of autonomous agents discovering each other, coordinating supply chain decisions, adapting to disruptions, and explaining their reasoning — all with mock data and smooth animations.

## Color & Style
- Off-white background, deep blue primary, teal secondary, soft red for alerts, soft green for success paths
- Cards with soft shadows, rounded corners, generous whitespace
- Smooth transitions on disruption simulation — no dark theme, no clutter

## Layout (Top to Bottom)

### Header Bar
- Title: "Self-Healing Supply Chain" with subtitle "NANDA-Native Internet of Agents"
- Right side: green status badge showing "System Healthy" (changes to warning state after disruption)

### Section 1 — Agent Registry Panel
- 5 agent cards in a responsive grid (Procurement, Supplier A, Supplier B, Logistics, Compliance)
- Each card shows name, role, capability tags, active status indicator, and mock endpoint
- Represents agent discovery via AgentFacts

### Section 2 — Live Supply Graph
- Central network visualization using SVG — nodes for Suppliers, Ports, Warehouse, Manufacturer connected by edges
- Current optimal path highlighted in green with cost/time/risk labels on hover
- **"Simulate Disruption" button** — clicking it animates a port closure (node turns red), re-routes the path through an alternate route highlighted in green, and triggers updates across all other sections

### Section 3 — Coordination Timeline
- Vertical timeline of agent-to-agent messages styled like chat logs
- Shows the full coordination cascade (discover → quote → route → compliance)
- After disruption, new renegotiation messages animate in with a visual separator

### Section 4 — Agent Transparency Panel (Featured)
- Prominent card explaining agent reasoning in plain English
- Updates after disruption to explain why Supplier B was chosen, why the alternate route was selected, and compliance verification
- Clean, readable text with highlighted key terms

### Section 5 — Metrics Bar
- Horizontal row of 4 stat cards: Total Cost, Estimated Delivery Time, Risk Score, Active Agents
- Values animate/update after disruption simulation to reflect the new plan

## Interactions
- Single "Simulate Disruption" button drives the entire demo flow
- All sections react to the disruption state with smooth transitions
- A "Reset" button restores the original state

