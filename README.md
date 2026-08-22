# RannRakshak AI

## Smart Rann of Kutch Eco-Tourism & Carrying Capacity Planner

> **RannRakshak AI** is an Agentic AI-powered sustainable tourism decision-support platform designed to help authorities, tourism planners, local communities, and travelers manage visitor pressure across the Rann of Kutch while protecting fragile ecosystems, conserving desert water resources, supporting traditional artisan families, and enhancing tourist experiences.

> [!IMPORTANT]
> **Hackathon Demonstration Prototype**: This repository contains a fully functional, deterministic multi-agent tourism intelligence prototype developed for live hackathon evaluation.

---

## 📋 Table of Contents
- [1. Project Overview](#1-project-overview)
- [2. Problem Statement](#2-problem-statement)
- [3. Solution Architecture](#3-solution-architecture)
- [4. Agentic AI Pipeline](#4-agentic-ai-pipeline)
- [5. Key Features](#5-key-features)
- [6. Technology Stack](#6-technology-stack)
- [7. Project Structure](#7-project-structure)
- [8. Installation & Setup](#8-installation--setup)
- [9. Production Build](#9-production-build)
- [10. Hackathon Demo Workflow](#10-hackathon-demo-workflow)
- [11. Multilingual & Accessibility](#11-multilingual--accessibility)
- [12. Data & AI Disclaimer](#12-data--ai-disclaimer)
- [13. Future Roadmap](#13-future-roadmap)
- [14. Contributing](#14-contributing)

---

## 1. Project Overview

During the peak *Rann Utsav* season (November–February), over 500,000 tourists converge on the White Desert hub of Dhordo. This massive seasonal surge creates severe bottlenecks:
- **Ecological Stress**: Salt crust habitat degradation and wildlife disturbance.
- **Resource Depletion**: Desert aquifer water table stress and solid waste accumulation.
- **Economic Disparity**: High concentration of tourist spending in Dhordo while neighboring artisan villages (Hodka, Nirona, Khavda) remain under-visited.

**RannRakshak AI** solves this challenge by transitioning from passive crowd forecasting to an active **Agentic AI Decision Engine** that continuously predicts visitor influx, evaluates ecological carrying limits, redistributes tourist traffic to high-impact cultural alternatives, empowers pastoral communities, and measures regional sustainability impact.

---

## 2. Problem Statement

1. **Unmanaged Overcrowding**: Concentrated tourist arrivals exceed local carrying limits (>85% capacity spike).
2. **Fragile Habitats**: Delicate salt marshes and desert sanctuaries face irreversible compaction.
3. **Desert Water Scarcity**: Peak tourism coincides with the driest winter months, straining local water reserves.
4. **Artisan Marginalization**: Traditional craftsmen lineages (Rogan Art, Ajrakh printing, Copper Bell forging) miss out on direct economic benefits.
5. **Lack of Decision Support**: Tourism authorities lack real-time predictive simulation tools for proactive traffic management.

---

## 3. Solution Architecture

RannRakshak AI operates on a 5-stage continuous feedback loop:

```
PREDICT → PROTECT → REDISTRIBUTE → EMPOWER → MEASURE
```

- **PREDICT**: Forecast visitor influx and peak crowd hours.
- **PROTECT**: Monitor real-time water stress, waste accumulation, and habitat sensitivity thresholds.
- **REDISTRIBUTE**: Redirect visitor traffic from overloaded hubs (Dhordo) to serene heritage alternatives (Hodka, Nirona, Khavda, Lakhpat).
- **EMPOWER**: Embed authentic artisan workshops directly into traveler itineraries for economic upliftment.
- **MEASURE**: Quantify regional Eco Score gains, water savings, carbon reduction, and village revenue generation.

---

## 4. Agentic AI Pipeline

The system is powered by **5 Cooperating AI Agents** coordinated by a central **AI Orchestrator**:

```
Tourism Inflow Data
       │
       ▼
┌────────────────────────────────────────┐
│  1. Tourist Load Forecasting Agent     │  Predicts 24-hr influx & peak hours
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│  2. Ecological Carrying Capacity Agent │  Evaluates water, waste & habitat caps
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│  3. Sustainable Itinerary Agent        │  Reroutes visitors to Hodka & Nirona
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│  4. Local Artisan & Community Agent   │  Integrates Rogan & Ajrakh workshops
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│  5. Tourism Impact Agent               │  Calculates Eco Score & water savings
└──────────────────┬─────────────────────┘
                   │
                   ▼
┌────────────────────────────────────────┐
│         AI ORCHESTRATOR ENGINE         │  Final Multi-Objective Decision
└────────────────────────────────────────┘
```

1. **Tourist Load Forecasting Agent**: Predicts multi-factor visitor influx and peak hourly arrival curves.
2. **Ecological Carrying Capacity Agent**: Monitors salt crust vulnerability, water aquifer stress (42%), and waste accumulation.
3. **Sustainable Itinerary Agent**: Rebalances tourist traffic towards lower-pressure heritage destinations.
4. **Local Artisan & Community Agent**: Directs financial empowerment to master craftsmen and women embroidery collectives.
5. **Tourism Impact Agent**: Computes macro sustainability metrics and comparative baseline analytics.
6. **AI Orchestrator Engine**: Balances multi-objective weights (Ecology 35%, Community 25%, Tourist Experience 20%, Water 10%, Efficiency 10%).

---

## 5. Key Features

- **🌅 3D White Desert Experience**: Interactive WebGL desert landscape built with Three.js & React Three Fiber.
- **🎛️ RannRakshak AI Command Center**: Real-time KPI analytics, destination risk watch, and system status indicators (`🟢 AI SYSTEM ACTIVE`).
- **🗺️ Dynamic Tourism Heatmap & Redistribution Map**: SVG capacity map with pressure heatmaps and animated flow lines showing visitor reallocation (Dhordo -1,150, Hodka +450, Nirona +350, Khavda +350).
- **🔮 WHAT-IF Tourism Simulator**: Interactive scenario controls (Inflow Multiplier, Festival Pressure, Water Level, Temperature, Road Capacity, Sensitivity) with instant scenario simulation.
- **⚖️ BEFORE vs AI-MANAGED Tourism Comparison**: Side-by-side comparative analysis (Dhordo Load 94% → 76%, Eco Score 58 → 89, Water Stress 61% → 38%).
- **🎯 Multi-Objective Sustainability Optimizer**: Priority weight sliders balancing ecological protection, community income, and visitor satisfaction score (88/100).
- **🛡️ Rann Early Warning Center**: Real-time threshold monitoring (🔴 Critical, 🟠 Warning, 🟡 Watch, 🟢 Stable) with timeline predictions (+6h, +12h, +24h) and `APPLY AI PLAN` actions.
- **🚀 3-Minute Judge Demo Mode**: Automated 10-step hackathon presentation demonstrating complete pressure redistribution and impact reporting.
- **💬 AI Companion & Voice Input**: Local deterministic speech/text assistant answering travel queries with Explainable AI justifications ("WHY DID AI CHOOSE THIS?").
- **🌐 Multilingual System**: Full interface support for **English**, **Gujarati (ગુજરાતી)**, and **Hindi (हिन्दी)** with persistent selection.
- **🌓 Light / Dark / System Theme System**: Accessible high-contrast styling adapting dynamically to OS color preferences (`prefers-color-scheme`).
- **🪡 Communities & Artisan Linkage**: Direct booking for authentic Rogan Art, Ajrakh printing, Copper Bell, and Mud-Mirror workshops.
- **🪪 My Kutch Impact Passport**: Gamified XP leveling system, unlocked achievements, and personal eco metrics tracking.

---

## 6. Technology Stack

- **Core Framework**: [React 18](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) & Vanilla CSS Glassmorphism
- **3D Graphics**: [Three.js](https://threejs.org/), [@react-three/fiber](https://docs.pmnd.rs/react-three-fiber), [@react-three/drei](https://github.com/pmndrs/drei)
- **Data Visualization**: [Recharts 2](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Routing**: [React Router DOM v6](https://reactrouter.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & [Canvas Confetti](https://github.com/catdad/canvas-confetti)

---

## 7. Project Structure

```
RannRakshak-AI/
├── public/
│   └── favicon.ico
├── src/
│   ├── agents/
│   │   ├── AIOrchestrator.ts
│   │   ├── CarryingCapacityAgent.ts
│   │   ├── LocalCommunityAgent.ts
│   │   ├── SustainableItineraryAgent.ts
│   │   ├── TourismImpactAgent.ts
│   │   └── TouristLoadForecastAgent.ts
│   ├── components/
│   │   ├── 3d/
│   │   │   └── RannDesertScene.tsx
│   │   ├── agents/
│   │   │   ├── AgentNetworkGraph.tsx
│   │   │   ├── HackathonDemoModal.tsx
│   │   │   └── LiveAgentWorkflow.tsx
│   │   ├── analytics/
│   │   │   ├── BeforeAfterComparison.tsx
│   │   │   ├── EarlyWarningSystem.tsx
│   │   │   ├── SustainabilityOptimizer.tsx
│   │   │   └── WhatIfSimulator.tsx
│   │   ├── common/
│   │   │   ├── AIStatusPopover.tsx
│   │   │   ├── ExploreDropdown.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProfileMenu.tsx
│   │   │   └── ThemeSelector.tsx
│   │   ├── companion/
│   │   │   └── AICompanion.tsx
│   │   ├── dashboard/
│   │   │   ├── KPICard.tsx
│   │   │   └── TouristFlowChart.tsx
│   │   ├── map/
│   │   │   └── KutchMap.tsx
│   │   └── planner/
│   │       ├── AlternativeDestinations.tsx
│   │       └── EcoScoreGauge.tsx
│   ├── context/
│   │   ├── AppContext.tsx
│   │   ├── LanguageContext.tsx
│   │   └── ThemeContext.tsx
│   ├── data/
│   │   ├── artisans.ts
│   │   ├── destinations.ts
│   │   ├── ecoZones.ts
│   │   └── translations.ts
│   ├── pages/
│   │   ├── AgentsView.tsx
│   │   ├── Communities.tsx
│   │   ├── Dashboard.tsx
│   │   ├── EcoZones.tsx
│   │   ├── Forecast.tsx
│   │   ├── Home.tsx
│   │   ├── Impact.tsx
│   │   ├── Planner.tsx
│   │   └── Profile.tsx
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── soundEffects.ts
│   │   └── speechRecognition.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 8. Installation & Setup

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/K1905-cpu/RannRakshak-AI.git
   cd RannRakshak-AI
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000/`.

---

## 9. Production Build

To test or generate the production build:

```bash
# Build the production bundle
npm run build

# Preview the production build locally
npm run preview
```
The preview server will run on `http://localhost:4173/`.

---

## 10. Hackathon Demo Workflow

To test the automated presentation during judging:
1. Click **`🚀 START 3-MIN JUDGE DEMO`** in the top navigation bar.
2. The system executes a 10-stage automated walkthrough:
   - **Step 1**: Baseline tourism load.
   - **Step 2**: Dhordo visitor influx spike (94%).
   - **Step 3**: Forecast Agent flags peak crowd.
   - **Step 4**: Carrying Capacity Agent identifies water table stress (88%).
   - **Step 5**: AI Orchestrator activates rebalancing pipeline.
   - **Step 6**: Itinerary Agent redirects 1,150 visitors to Hodka & Nirona.
   - **Step 7**: Community Agent embeds handicraft workshops.
   - **Step 8**: Heatmap and flow lines update dynamically on the map.
   - **Step 9**: Impact Agent calculates Eco Score jump (62 → 89).
   - **Step 10**: Final impact report appears with `REPLAY DEMO` option.

---

## 11. Multilingual & Accessibility

- **Languages Supported**:
  - 🇬🇧 English (`en`)
  - 🇮🇳 Gujarati (`gu` - ગુજરાતી)
  - 🇮🇳 Hindi (`hi` - हिन्दी)
- **Accessibility Features**:
  - Full keyboard navigation (`Escape` closes drawers/modals, `Tab` focus management).
  - Explicit `aria-label` attributes on interactive elements.
  - High-contrast Light Theme text (`#0F172A` on `#F8FAFC`).
  - Font size adjustment support in global context.

---

## 12. Data & AI Disclaimer

> [!CAUTION]
> **Simulated Prototype Data**: RannRakshak AI is a hackathon demonstration prototype. Tourism influx numbers, aquifer water levels, solid waste indices, and impact values shown are simulated demo figures. They should **not** be treated as official government statistics or official environmental measurements.

---

## 13. Future Roadmap

- 🛰️ **IoT Sensor Integration**: Live integration with soil moisture, aquifer level, and air quality sensors.
- 🚗 **ANPR & Traffic Gateways**: Real-time vehicular toll gate counting at Bhuj checkpoint.
- 🛰️ **Satellite Imagery**: Sentinel-2 remote sensing for salt crust erosion tracking.
- 🏢 **Government Portal Integration**: Direct integration with Gujarat Tourism official booking portals.

---

## 14. Contributing

Contributions are welcome!
1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'feat: Add AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
