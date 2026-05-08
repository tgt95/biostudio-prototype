# BioStudio AI - Interactive Prototype

An interactive prototype for the BioStudio AI research workspace, inspired by the bio.xyz chat product and BioTuring ecosystem.

This prototype puts a **Jupyter Notebook** at the center of the scientist's workflow, with an integrated AI assistant panel on the right side.

---

## Features

### 1. Jupyter Notebook (Center Panel - Main Workspace)
A fully interactive JupyterLab-styled notebook is the primary working area:

- **Notebook toolbar**: Run All, Run Cell, Add Cell, Save, Undo, Export
- **Code cells** with Python/Scanpy bioinformatics code (realistic scRNA-seq analysis)
- **Markdown cells** for documentation and findings
- **Interactive execution**: Click the Run button (or `[ ]` prompt) to execute cells with simulated output
- **Realistic outputs**:
  - Text/stream output (dataset stats, DEG tables)
  - **UMAP scatter plot** (Recharts): colored by response status
  - **Bar chart** (Recharts): cell type composition comparison
  - **DEG table**: Top differentially expressed genes
- **Cell actions**: Move up/down, delete, add code/markdown cell
- **Kernel status indicator**: Idle / Busy / Error

### 2. AI Assistant Panel (Right Panel)
An 8-tab AI copilot panel that provides research intelligence alongside the notebook:

- **Chat**: Conversational AI about the current notebook/analysis
- **Overview**: Objective, hypothesis, conclusion, confidence score
- **Data**: Dataset metadata, quality metrics, uploaded files
- **Literature**: Supporting papers with relevance scores
- **Analysis**: Methods, parameters, and findings
- **Prediction**: Predictions with confidence, evidence, and caveats
- **Report**: Auto-generated manuscript-ready summary with export
- **Next Steps**: Priority-ranked recommended follow-up actions

The AI panel is collapsible — a floating button in the bottom-right corner reopens it.

### 3. Sidebar (Left Panel)
- Workspace switcher (Personal / Team workspaces)
- Navigation: AI Research, Projects, File Browser, Catalogs, Environments, Debugger, TOC
- Research threads with status indicators and assay-type icons
- Projects list

### 4. BioStudio Core Modules
- **Projects**: Card grid with assay-type icons, detail view with notebooks
- **File Browser**: Multi-source storage (Home, Core, Cloud), file/folder listing
- **Catalogs**: Label-based data discovery, advanced filter
- **Environments**: Environment list with Python/R versions, package management
- **Debugger**: Play/pause/step, call stack, breakpoints, variables
- **Table of Contents**: Notebook heading navigation

---

## Mock Data Scenarios

1. **Melanoma scRNA-seq Resistance** (active thread)
   - 12,847 cells, 4 patients (2 responders, 2 non-responders)
   - Full Scanpy pipeline: QC, normalization, clustering, annotation, DEG, GSEA
   - Exhausted CD8+ T-cell analysis
   - Talk2Data references

2. **Bulk RNA-seq Responder vs Non-responder** (completed)
   - DEG validity check
   - Batch correction issue detection

3. **Spatial Transcriptomics Tumor Margin** (active)
   - Neighborhood analysis
   - Immune exclusion phenotype

---

## Tech Stack
- Next.js 16 + React + TypeScript
- Tailwind CSS
- Lucide React icons
- Recharts (for notebook plots)

---

## How to Run

### Development
```bash
cd biostudio-ai-prototype
npm run dev
```

### Static Build
```bash
cd biostudio-ai-prototype
npm run build
```

The static build is output to `./dist/`. Open `dist/index.html` in a browser.

---

## Project Structure
```
biostudio-ai-prototype/
├── app/
│   ├── components/
│   │   ├── Sidebar.tsx          # Left navigation
│   │   ├── JupyterNotebook.tsx  # Center Jupyter notebook (MAIN)
│   │   ├── AIAssistantPanel.tsx # Right AI chat + research state
│   │   ├── ProjectView.tsx      # Projects grid + detail
│   │   ├── FileBrowser.tsx      # File browser
│   │   ├── CatalogView.tsx      # Data catalog
│   │   ├── EnvironmentView.tsx  # Environment manager
│   │   ├── DebuggerView.tsx     # Debugger panel
│   │   └── TOCView.tsx          # Table of contents
│   ├── data/
│   │   └── mockData.ts          # All mock data
│   ├── page.tsx                 # Main page layout (Notebook + AI)
│   ├── layout.tsx               # Root layout
│   └── globals.css              # Global styles
├── dist/                         # Static build output
└── README.md
```
