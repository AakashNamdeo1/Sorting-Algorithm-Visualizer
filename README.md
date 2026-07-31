# Sorting Algorithm Visualizer

An interactive, high-performance web application built to visualize, compare, and analyze various sorting algorithms in real time. Designed for students, educators, and developers to intuitively understand algorithmic complexity, step-by-step execution, and performance characteristics.

---

## Features

- ** Step-by-Step Interactive Visualizer**
  - Smooth bar graph animations highlighting active comparisons, swaps, pivots, and sorted elements.
  - Step-by-step playback controls (Play, Pause, Step Forward/Back, Speed adjustment).
  - Real-time operational metrics tracking **Comparisons**, **Swaps**, and **Array Accesses**.

- ** Algorithm Race Comparison Mode**
  - Run and compare multiple sorting algorithms side-by-side on identical datasets.
  - Performance benchmarks comparing total operations and step efficiency.

- ** Python Code & IDE Lab**
  - Synchronized line-by-line Python code highlighting as the visualizer steps through the array.
  - Interactive Python IDE / sandbox to write or tweak sorting implementations.

- ** Theory & Complexity Matrix**
  - Comprehensive reference table detailing Best, Average, and Worst-case Time Complexities ($O(n)$, $O(n \log n)$, $O(n^2)$), Space Complexity, Stability, and In-place sorting status.

- ** Array Controls & Presets**
  - Adjustable array size and execution speed.
  - Presets: *Random*, *Nearly Sorted*, *Reversed*, *Few Unique*, *Already Sorted*, *Pyramid*, and *Custom Input*.

---

##  Tech Stack

- **Frontend:** React 19, TypeScript, Tailwind CSS, Motion
- **Backend:** Express.js, Node.js (TypeScript)
- **Tooling & Build:** Vite, `tsx`, `esbuild`
- **Icons:** Lucide React

---

##  Getting Started

### Prerequisites

Ensure you have **Node.js** (v18 or higher) and **npm** installed on your system.

1. Clone the Repository

```bash
git clone https://github.com/your-username/sorting-algorithm-visualizer.git
cd sorting-algorithm-visualizer

**2. Install Dependencies**
code
Bash
npm install
**3. Environment Setup**
Create a .env file in the root directory if needed (refer to .env.example):
code
Env
PORT=3000
**4. Run Development Server**
code
Bash
npm run dev
Open your browser and navigate to http://localhost:3000.


**Available Scripts**
npm run dev – Starts the Express server with Vite dev middleware on port 3000.
npm run build – Bundles the Vite frontend and compiles server.ts into dist/server.cjs.
npm start – Runs the production build from dist/server.cjs.
npm run lint – Runs TypeScript type checking (tsc --noEmit).






├── python_backend/       # Python helper scripts / engine
├── src/
│   ├── components/       # Visualizer, Controls, IDE, Theory, and Race mode components
│   ├── lib/              # Utility functions and algorithm logic
│   ├── App.tsx           # Main App layout & tab routing
│   ├── main.tsx          # React entry point
│   └── types.ts          # TypeScript interfaces & types
├── .env.example          # Sample environment variables
├── index.html            # HTML entry point
├── package.json          # Dependencies & scripts
├── server.ts             # Express server entry point
├── tsconfig.json         # TypeScript configuration
└── vite.config.ts        # Vite configuration
