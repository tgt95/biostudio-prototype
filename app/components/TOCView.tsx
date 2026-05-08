'use client';

import { RiTableLine } from '@remixicon/react';

const headings = [
  { level: 1, text: 'Melanoma scRNA-seq Analysis: Treatment Resistance', line: 1 },
  { level: 2, text: 'Data Loading and Preprocessing', line: 8 },
  { level: 3, text: 'Quality control', line: 15 },
  { level: 3, text: 'Normalization', line: 22 },
  { level: 2, text: 'Dimensionality Reduction', line: 30 },
  { level: 3, text: 'PCA', line: 32 },
  { level: 3, text: 'UMAP', line: 38 },
  { level: 2, text: 'Clustering and Cell Type Annotation', line: 45 },
  { level: 3, text: 'Leiden clustering', line: 47 },
  { level: 3, text: 'Marker gene analysis', line: 54 },
  { level: 2, text: 'Differential Expression', line: 62 },
  { level: 2, text: 'Pathway Enrichment', line: 78 },
  { level: 2, text: 'Results and Interpretation', line: 90 },
];

export default function TOCView() {
  return (
    <div className="flex flex-col h-full bg-background">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Table of Contents</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Navigate notebook sections</p>
      </div>

      <div className="flex-1 p-4 overflow-y-auto">
        <div className="space-y-0.5">
          {headings.map((heading, i) => (
            <button
              key={i}
              className={`w-full text-left px-3 py-2 rounded-lg hover:bg-accent/40 transition-colors ${
                heading.level === 1
                  ? 'text-sm font-semibold text-muted-foreground'
                  : heading.level === 2
                  ? 'text-xs text-muted-foreground ml-3'
                  : 'text-[11px] text-muted-foreground ml-6'
              }`}
            >
              {heading.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
