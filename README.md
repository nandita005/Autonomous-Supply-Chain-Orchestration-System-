# Agent Navigator: Supply Chain Resilience Dashboard

**Navigate Supply Chain Disruptions with AI Agents**

Agent Navigator is a specialized dashboard designed to visualize and manage supply chain resilience. It simulates a network of AI agents (Supplier, Logistics, Risk, Procurement, Coordinator) working together to handle disruptions such as weather events. The application provides real-time visualization of the supply chain graph, agent coordination timelines, and key performance metrics.

## 🚀 Features

-   **Interactive Supply Chain Graph**: Visualizes the flow of goods and information between suppliers, manufacturers, and distributors. Dynamically updates to show disrupted paths vs. optimized recovery paths.
-   **Agent Coordination Timeline**: A chronological view of agent interactions, decisions, and status updates during normal operations and disruption events.
-   **Real-time Metrics Dashboard**: Monitors critical KPIs including Total Cost, Estimated Time of Arrival (ETA), and Reliability scores.
-   **Disruption Simulation**: Toggle between "Normal" and "Disrupted" states to see how the agent network autonomously re-routes and optimizes the supply chain.
-   **Explainable AI**: Provides text-based explanations of the current system state and agent decisions.

## 🛠️ Tech Stack

### Frontend
-   **Framework**: [React](https://react.dev/) with [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
-   **State Management & Data Fetching**: [TanStack Query (React Query)](https://tanstack.com/query/latest)
-   **Visualization**: [Recharts](https://recharts.org/) (Charts), HTML Canvas/SVG (Graph)
-   **Icons**: [Lucide React](https://lucide.dev/)

### Backend
-   **Runtime**: [Node.js](https://nodejs.org/)
-   **Framework**: [Express.js](https://expressjs.com/)

## 📂 Project Structure

```
agent-navigator/
├── server/                 # Backend API
│   ├── index.js            # Entry point for Express server
│   ├── data.js             # Mock data for agents, graph, and scenarios
│   └── package.json        # Backend dependencies
├── src/                    # Frontend Application
│   ├── api/                # API client functions
│   ├── components/         # React components
│   │   ├── dashboard/      # Dashboard-specific widgets (Graph, Timeline, Metrics)
│   │   └── ui/             # Reusable UI components (shadcn)
│   ├── hooks/              # Custom React hooks
│   ├── pages/              # Application pages (Index, etc.)
│   └── App.tsx             # Main application component
├── package.json            # Frontend dependencies
└── vite.config.ts          # Vite configuration
```

## 🏁 Getting Started

### Prerequisites
-   [Node.js](https://nodejs.org/) (LTS version recommended)
-   npm or yarn

### Installation & Running

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd agent-navigator
    ```

2.  **Setup and Run the Backend**
    Open a terminal and navigate to the server directory:
    ```bash
    cd server
    npm install
    npm run dev  # Runs on http://localhost:3000
    ```

3.  **Setup and Run the Frontend**
    Open a **new** terminal window and navigate to the root directory:
    ```bash
    # (If you are not already in the root)
    npm install
    npm run dev
    ```
    The frontend will typically start on `http://localhost:8080` (or similar, check the console output).

## 🎮 Usage

1.  Open the frontend URL in your browser.
2.  Use the **"Simulate Disruption"** toggle switch in the dashboard header.
3.  **Observe**:
    -   **Graph**: Watch the path change color (e.g., from green to red/orange) and reroute.
    -   **Timeline**: See new messages from agents handling the disruption (e.g., "Risk Agent detected storm").
    -   **Metrics**: Cost and Time values will update to reflect the new scenario.

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is open-source and available under the MIT License.
