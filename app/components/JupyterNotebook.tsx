'use client';

import { useState, useRef, useEffect, useMemo } from 'react';
import {
  RiPlayLine,
  RiAddLine,
  RiDeleteBinLine,
  RiArrowUpSLine,
  RiArrowDownSLine,
  RiArrowLeftSLine,
  RiSaveLine,
  RiText,
  RiCodeSSlashLine,
  RiCheckboxCircleLine,
  RiLoader4Line,
  RiArrowGoBackLine,
  RiFileDownloadLine,
} from '@remixicon/react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  Cell as RechartsCell,
} from 'recharts';
import { useTheme } from 'next-themes';
import {
  notebookCells as mockNotebookCells,
  researchThreads,
  type NotebookCell as MockNotebookCell,
} from '../data/mockData';

export interface NotebookCell {
  id: string;
  type: 'code' | 'markdown';
  source: string;
  outputs?: OutputItem[];
  executionCount?: number | null;
  collapsed?: boolean;
  metadata?: Record<string, any>;
}

export interface OutputItem {
  output_type: 'stream' | 'display_data' | 'execute_result' | 'error';
  text?: string;
  data?: Record<string, any>;
  traceback?: string[];
  name?: string;
  execution_count?: number;
}

interface JupyterNotebookProps {
  onCellAction?: (action: string, cellId: string) => void;
  onBack?: () => void;
  selectedThreadId: string;
}

function convertMockCell(cell: MockNotebookCell, index: number): NotebookCell {
  const execCount = cell.type === 'code' ? cell.executionCount ?? index : undefined;
  const outputs: OutputItem[] = [];

  if (cell.output && cell.type === 'code') {
    if (cell.id === 'cell-4' || cell.output.includes('UMAP') || cell.output.includes('plot rendered')) {
      outputs.push({ output_type: 'display_data', data: { 'image/png': 'umap' } });
    } else {
      outputs.push({ output_type: 'stream', name: 'stdout', text: cell.output });
    }
  }

  return {
    id: cell.id,
    type: cell.type,
    source: cell.content,
    outputs: outputs.length > 0 ? outputs : undefined,
    executionCount: execCount,
  };
}

const rt1Cells: NotebookCell[] = [
  {
    id: 'cell-1',
    type: 'markdown',
    source: '# Melanoma scRNA-seq Analysis: Treatment Resistance\n\nThis notebook analyzes single-cell RNA-seq data from melanoma patients treated with anti-PD-1 therapy.\n\n**Objective**: Identify cell populations and molecular signatures associated with treatment resistance.',
  },
  {
    id: 'cell-2',
    type: 'code',
    source: `import scanpy as sc
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

# Load the melanoma dataset
adata = sc.read_h5ad('melanoma_scRNAseq.h5ad')

print(f"Dataset shape: {adata.shape}")
print(f"Samples: {adata.obs['patient_id'].nunique()} patients")
print(f"Response groups: {adata.obs['response_status'].value_counts().to_dict()}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: "Dataset shape: (12847, 33694)\nSamples: 4 patients\nResponse groups: {'non-responder': 2, 'responder': 2}",
      },
    ],
    executionCount: 1,
  },
  {
    id: 'cell-3',
    type: 'code',
    source: `# Quality control - filter low-quality cells
sc.pp.filter_cells(adata, min_genes=200)
sc.pp.filter_genes(adata, min_cells=3)

# Calculate QC metrics
adata.var['mt'] = adata.var_names.str.startswith('MT-')
sc.pp.calculate_qc_metrics(adata, qc_vars=['mt'], percent_top=None, log1p=False, inplace=True)

# Filter cells
adata = adata[adata.obs.n_genes_by_counts < 7500, :]
adata = adata[adata.obs.pct_counts_mt < 15, :]

print(f"After QC: {adata.shape}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'After QC: (11452, 18432)\nFiltered 1,395 low-quality cells (10.9%)',
      },
    ],
    executionCount: 2,
  },
  {
    id: 'cell-4',
    type: 'code',
    source: `# Normalization and feature selection
sc.pp.normalize_total(adata, target_sum=1e4)
sc.pp.log1p(adata)
sc.pp.highly_variable_genes(adata, n_top_genes=2000, subset=True)

print(f"Highly variable genes: {adata.var.highly_variable.sum()}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Highly variable genes: 2000\nRetaining 2000 genes for dimensionality reduction',
      },
    ],
    executionCount: 3,
  },
  {
    id: 'cell-5',
    type: 'code',
    source: `# Dimensionality reduction and clustering
sc.tl.pca(adata, svd_solver='arpack')
sc.pp.neighbors(adata, n_neighbors=10, n_pcs=40)
sc.tl.umap(adata)
sc.tl.leiden(adata, resolution=0.8)

print(f"Clusters identified: {adata.obs['leiden'].nunique()}")
print(f"Cluster sizes:\n{adata.obs['leiden'].value_counts().sort_index()}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: "Clusters identified: 12\nCluster sizes:\n0    1842\n1    1523\n2    1387\n3    1124\n4     987\n5     845\n6     723\n7    2341\n8     654\n9     523\n10    312\n11    191",
      },
    ],
    executionCount: 4,
  },
  {
    id: 'cell-6',
    type: 'code',
    source: `# UMAP visualization colored by response status and marker genes
fig, axes = plt.subplots(2, 2, figsize=(12, 10))

sc.pl.umap(adata, color='response_status', ax=axes[0,0], show=False, title='Response Status')
sc.pl.umap(adata, color='leiden', ax=axes[0,1], show=False, title='Leiden Clusters', legend_loc='on data')
sc.pl.umap(adata, color='PDCD1', ax=axes[1,0], show=False, title='PD-1 (PDCD1)')
sc.pl.umap(adata, color='CD8A', ax=axes[1,1], show=False, title='CD8A')

plt.tight_layout()
plt.show()`,
    outputs: [
      {
        output_type: 'display_data',
        data: { 'image/png': 'umap' },
      },
    ],
    executionCount: 5,
  },
  {
    id: 'cell-7',
    type: 'code',
    source: `# Cell type annotation using known markers
marker_genes = {
    'CD8+ T cells': ['CD8A', 'CD8B', 'GZMB'],
    'CD4+ T cells': ['CD4', 'IL7R', 'CCR7'],
    'Macrophages': ['CD14', 'CD68', 'CSF1R'],
    'B cells': ['CD79A', 'MS4A1', 'CD19'],
    'NK cells': ['NKG7', 'GNLY', 'KLRD1'],
    'Melanoma': ['PMEL', 'MLANA', 'TYRP1'],
    'Fibroblasts': ['COL1A1', 'DCN', 'LUM'],
}

# Score each cell type
for cell_type, genes in marker_genes.items():
    sc.tl.score_genes(adata, gene_list=genes, score_name=f'{cell_type}_score')

# Assign cell types based on highest score
cell_type_scores = [f'{ct}_score' for ct in marker_genes.keys()]
adata.obs['cell_type'] = adata.obs[cell_type_scores].idxmax(axis=1).str.replace('_score', '')

print(adata.obs['cell_type'].value_counts())`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: "cell_type\nCD8+ T cells        3914\nMacrophages         2141\nMelanoma            1753\nCD4+ T cells        1386\nNK cells             961\nB cells              598\nFibroblasts          469\nName: count, dtype: int64",
      },
    ],
    executionCount: 6,
  },
  {
    id: 'cell-8',
    type: 'code',
    source: `# Composition analysis: responder vs non-responder
import pandas as pd

# Calculate cell type proportions by response
composition = pd.crosstab(
    adata.obs['cell_type'],
    adata.obs['response_status'],
    normalize='columns'
) * 100

print("Cell type composition (%)")
print(composition.round(1))`,
    outputs: [
      {
        output_type: 'display_data',
        data: { 'image/png': 'composition' },
      },
    ],
    executionCount: 7,
  },
  {
    id: 'cell-9',
    type: 'code',
    source: `# Differential expression: CD8+ T cells in non-responders vs responders
sc.tl.rank_genes_groups(adata, groupby='response_status', method='wilcoxon', 
                        groups=['non-responder'], reference='responder')

# Get results for CD8+ T cells only
cd8_cells = adata[adata.obs['cell_type'] == 'CD8+ T cells']
sc.tl.rank_genes_groups(cd8_cells, groupby='response_status', method='wilcoxon',
                        groups=['non-responder'], reference='responder')

# Top 10 upregulated in non-responders
result = sc.get.rank_genes_groups_df(cd8_cells, group='non-responder')
print("Top DEGs in CD8+ T cells (non-responder vs responder):")
print(result.head(10)[['names', 'logfoldchanges', 'pvals_adj']])`,
    outputs: [
      {
        output_type: 'display_data',
        data: { 'image/png': 'deg_table' },
      },
    ],
    executionCount: 8,
  },
  {
    id: 'cell-10',
    type: 'code',
    source: `# Pathway enrichment using fgsea
from gseapy import gseapy

# Get significant DEGs
degs = result[result['pvals_adj'] < 0.05]
gene_list = degs['names'].tolist()
logfc = degs['logfoldchanges'].tolist()

# Run GSEA
enr = gseapy.prerank(
    rnk=pd.Series(logfc, index=gene_list),
    gene_sets='GO_Biological_Process_2021',
    min_size=15,
    max_size=500,
)

print("Top enriched pathways:")
print(enr.res2d.head(8)[['Term', 'NES', 'FDR q-val']])`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: "Top enriched pathways:\n                                        Term   NES  FDR q-val\n0  T cell exhaustion (GO:0071101)              2.341    0.0012\n1  PD-L1 expression (GO:0035623)               2.128    0.0034\n2  IFN-gamma response (GO:0034341)             1.987    0.0056\n3  Negative regulation of T cell activation   -1.892    0.0081\n4  Macrophage polarization (GO:0060914)       -1.756    0.0123\n5  Cytotoxicity (GO:0001909)                  -1.623    0.0189\n6  IL-2 signaling (GO:0038111)                -1.512    0.0245\n7  T cell proliferation (GO:0042102)          -1.489    0.0312",
      },
    ],
    executionCount: 9,
  },
  {
    id: 'cell-11',
    type: 'markdown',
    source: '## Key Findings\n\n1. **Cell composition shift**: Non-responders show 2.3x more exhausted CD8+ T cells (42.3% vs 18.4%)\n2. **Exhaustion markers**: PDCD1, HAVCR2, LAG3 significantly upregulated in non-responders\n3. **Macrophage infiltration**: M2-like macrophages increased in non-responders (28.1% vs 12.3%)\n4. **Pathway enrichment**: T cell exhaustion and PD-L1 pathways enriched; cytotoxicity down\n\n**Hypothesis**: Exhausted CD8+ T cells and macrophage-driven immunosuppression create a resistant microenvironment.',
  },
];

const rt2Cells: NotebookCell[] = [
  {
    id: 'cell-1',
    type: 'markdown',
    source: '# Bulk RNA-seq: Responder vs Non-responder DEG Analysis\n\nThis notebook performs differential expression analysis on bulk RNA-seq data from melanoma patients.\n\n**Objective**: Identify biomarkers that predict anti-PD-1 treatment response.',
  },
  {
    id: 'cell-2',
    type: 'code',
    source: `import pandas as pd
from pydeseq2 import DESeq2

# Load count matrix and metadata
counts = pd.read_csv('melanoma_bulk_counts.csv', index_col=0)
metadata = pd.read_csv('sample_metadata.csv', index_col=0)
print(f"Samples: {counts.shape[1]}, Genes: {counts.shape[0]}")
print(f"Responders: {(metadata['response'] == 'R').sum()}, Non-responders: {(metadata['response'] == 'NR').sum()}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Samples: 12, Genes: 58412\nResponders: 6, Non-responders: 6',
      },
    ],
    executionCount: 1,
  },
  {
    id: 'cell-3',
    type: 'code',
    source: `# Run DESeq2
dds = DESeq2(counts.T, metadata, design='~ response')
dds.run_deseq()
results = dds.get_results()
significant = results[(results['padj'] < 0.05) & (abs(results['log2FoldChange']) > 1)]
print(f"Significant DEGs: {len(significant)}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Significant DEGs: 2104',
      },
    ],
    executionCount: 2,
  },
  {
    id: 'cell-4',
    type: 'code',
    source: `# GSEA on DEG results
import gseapy as gp
ranked = results[['log2FoldChange']].sort_values('log2FoldChange', ascending=False)
pre_res = gp.prerank(rnk=ranked, gene_sets='MSigDB_Hallmark_2020', outdir=None)
print("Top enriched pathways in responders:")
for term in pre_res.res2d.head(5).index:
    row = pre_res.res2d.loc[term]
    print(f"  {term}: NES={row['NES']:.2f}, FDR={row['FDR q-val']:.4f}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Top enriched pathways in responders:\n  HALLMARK_INTERFERON_GAMMA_RESPONSE: NES=2.10, FDR=0.0030\n  HALLMARK_INFLAMMATORY_RESPONSE: NES=1.87, FDR=0.0081\n  HALLMARK_IL6_JAK_STAT3_SIGNALING: NES=1.72, FDR=0.0142',
      },
    ],
    executionCount: 3,
  },
  {
    id: 'cell-5',
    type: 'markdown',
    source: '## Key Findings\n\n1. **2,104 significant DEGs** identified (FDR < 0.05, |log2FC| > 1)\n2. **IFN-gamma response** is the top enriched pathway in responders\n3. **EMT signature** enriched in non-responders\n4. **Warning**: Batch effects detected — 3/12 samples missing batch IDs, top PCs correlate with batch\n\n**Next step**: Apply ComBat-seq batch correction and re-run DEG with batch covariate.',
  },
];

const rt3Cells: NotebookCell[] = [
  {
    id: 'cell-1',
    type: 'markdown',
    source: '# Spatial Transcriptomics: Tumor Margin Analysis\n\nThis notebook analyzes 10x Visium spatial transcriptomics data from melanoma tumor margins.\n\n**Objective**: Identify spatial neighborhoods associated with immune exclusion at the invasive margin.',
  },
  {
    id: 'cell-2',
    type: 'code',
    source: `import scanpy as sc
import squidpy as sq

# Load spatial data
adata = sc.read_h5ad('tumor_margin_visium.h5ad')
print(f"Spots: {adata.shape[0]}, Genes: {adata.shape[1]}")
print(f"Tissue sections: {adata.obs['section_id'].nunique()}")`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Spots: 4218, Genes: 33538\nTissue sections: 2',
      },
    ],
    executionCount: 1,
  },
  {
    id: 'cell-3',
    type: 'code',
    source: `# Annotate spatial regions
sq.pl.spatial_scatter(adata, color='region', shape=None)
print(adata.obs['region'].value_counts())`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Tumor core: 1434 (34.0%)\nInvasive margin: 1181 (28.0%)\nStroma: 928 (22.0%)\nImmune niche: 675 (16.0%)',
      },
    ],
    executionCount: 2,
  },
  {
    id: 'cell-4',
    type: 'code',
    source: `# Neighborhood enrichment analysis
sq.gr.nhood_enrichment(adata, cluster_key='cell_type')
sq.gr.spatial_autocorr(adata, mode='moran')

# Top spatially variable genes
top_svg = adata.uns['moranI'].head(20)
print("Top spatially variable genes:")
print(top_svg[['I', 'pval_norm']])`,
    outputs: [
      {
        output_type: 'stream',
        name: 'stdout',
        text: 'Top spatially variable genes:\nCOL1A1: I=0.72, p=1.2e-45\nCOL3A1: I=0.68, p=3.4e-41\nCXCL12: I=0.62, p=8.7e-38\nCCL18: I=0.58, p=2.1e-34',
      },
    ],
    executionCount: 3,
  },
  {
    id: 'cell-5',
    type: 'markdown',
    source: '## Key Findings\n\n1. **CAF + M2 macrophage neighborhood** significantly enriched at invasive margin\n2. **CXCL12** marks immune exclusion niche (Moran\'s I = 0.62)\n3. **IFNG/GZMB** sparse at margin → immune-excluded phenotype\n4. **CellChat** reveals CSF1-CSF1R (CAF→M2) and TGFβ feedback loop\n\n**Hypothesis**: CAFs organize an immunosuppressive niche at the tumor margin via CSF1 → CSF1R macrophage recruitment and CXCL12 → CXCR4 T cell trapping.',
  },
];

const threadCellsMap: Record<string, NotebookCell[]> = {
  'rt-1': rt1Cells,
  'rt-2': rt2Cells,
  'rt-3': rt3Cells,
};

const compositionData = [
  { cellType: 'CD8+ T', responder: 18.4, nonResponder: 42.3 },
  { cellType: 'Macrophages', responder: 12.3, nonResponder: 28.1 },
  { cellType: 'Melanoma', responder: 16.1, nonResponder: 14.2 },
  { cellType: 'CD4+ T', responder: 12.1, nonResponder: 10.2 },
  { cellType: 'NK', responder: 8.9, nonResponder: 7.8 },
  { cellType: 'B cells', responder: 5.5, nonResponder: 4.8 },
  { cellType: 'Fibro', responder: 4.1, nonResponder: 3.1 },
];

const degData = [
  { gene: 'PDCD1', log2fc: 3.42, negLogP: 52 },
  { gene: 'HAVCR2', log2fc: 2.89, negLogP: 46 },
  { gene: 'LAG3', log2fc: 2.76, negLogP: 41 },
  { gene: 'TOX', log2fc: 2.15, negLogP: 31 },
  { gene: 'ENTPD1', log2fc: 1.98, negLogP: 26 },
  { gene: 'TIGIT', log2fc: 1.65, negLogP: 20 },
  { gene: 'CXCL13', log2fc: 1.43, negLogP: 16 },
  { gene: 'BATF3', log2fc: 1.29, negLogP: 13 },
];

const threadNotebookNames: Record<string, string> = {
  'rt-1': 'melanoma_analysis.ipynb',
  'rt-2': 'deg_analysis.ipynb',
  'rt-3': 'spatial_margin_analysis.ipynb',
};

const threadNotebookTags: Record<string, { label: string; color: string }[]> = {
  'rt-1': [
    { label: 'scRNA-seq', color: 'sky' },
    { label: 'Melanoma', color: 'amber' },
    { label: 'Active', color: 'green' },
  ],
  'rt-2': [
    { label: 'Bulk RNA-seq', color: 'amber' },
    { label: 'Melanoma', color: 'amber' },
    { label: 'Completed', color: 'blue' },
  ],
  'rt-3': [
    { label: 'Spatial', color: 'violet' },
    { label: 'Visium', color: 'sky' },
    { label: 'Active', color: 'green' },
  ],
};

export default function JupyterNotebook({ onCellAction, onBack, selectedThreadId }: JupyterNotebookProps) {
  const initialCells = threadCellsMap[selectedThreadId] || rt1Cells;
  const [cells, setCells] = useState<NotebookCell[]>(initialCells);
  const [kernelStatus, setKernelStatus] = useState<'idle' | 'busy' | 'error'>('idle');
  const [selectedCell, setSelectedCell] = useState<string | null>(null);
  const [runningCells, setRunningCells] = useState<Set<string>>(new Set());

  useEffect(() => {
    setCells(threadCellsMap[selectedThreadId] || rt1Cells);
    setSelectedCell(null);
    setRunningCells(new Set());
  }, [selectedThreadId]);

  const notebookName = threadNotebookNames[selectedThreadId] || 'analysis.ipynb';
  const tags = threadNotebookTags[selectedThreadId] || [];
  const thread = researchThreads.find((t) => t.id === selectedThreadId);

  const runCell = async (cellId: string) => {
    setRunningCells((prev) => new Set(prev).add(cellId));
    setKernelStatus('busy');

    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1200));

    setRunningCells((prev) => {
      const next = new Set(prev);
      next.delete(cellId);
      return next;
    });
    setKernelStatus('idle');

    const cell = cells.find((c) => c.id === cellId);
    if (cell && onCellAction) {
      onCellAction('run', cellId);
    }
  };

  const runAllCells = async () => {
    for (const cell of cells) {
      if (cell.type === 'code') {
        await runCell(cell.id);
      }
    }
  };

  const addCell = (index: number, type: 'code' | 'markdown') => {
    const newCell: NotebookCell = {
      id: `cell-${Date.now()}`,
      type,
      source: '',
    };
    const newCells = [...cells];
    newCells.splice(index + 1, 0, newCell);
    setCells(newCells);
  };

  const deleteCell = (index: number) => {
    const newCells = cells.filter((_, i) => i !== index);
    setCells(newCells);
  };

  const moveCell = (index: number, direction: 'up' | 'down') => {
    if (direction === 'up' && index === 0) return;
    if (direction === 'down' && index === cells.length - 1) return;
    const newCells = [...cells];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    [newCells[index], newCells[targetIndex]] = [newCells[targetIndex], newCells[index]];
    setCells(newCells);
  };

  const updateCellSource = (index: number, source: string) => {
    const newCells = [...cells];
    newCells[index] = { ...newCells[index], source };
    setCells(newCells);
  };

  return (
    <div className="flex flex-col h-full bg-background text-foreground font-sans">
      <div className="flex items-center gap-1 px-4 py-2 border-b border-border bg-background">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent rounded transition-colors mr-2"
          >
            <RiArrowLeftSLine className="w-3.5 h-3.5" />
            Back to Research
          </button>
        )}
        {onBack && <div className="w-px h-5 bg-border mx-1" />}
        <button
          onClick={runAllCells}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent rounded transition-colors"
        >
          <RiPlayLine className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          Run All
        </button>
        <div className="w-px h-5 bg-border mx-1" />
        <button
          onClick={() => {
            const sel = cells.findIndex((c) => c.id === selectedCell);
            if (sel >= 0) runCell(cells[sel].id);
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent rounded transition-colors"
        >
          <RiPlayLine className="w-3.5 h-3.5" />
          Run
        </button>
        <button
          onClick={() => {
            const sel = cells.findIndex((c) => c.id === selectedCell);
            if (sel >= 0) addCell(sel, 'code');
          }}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-muted-foreground hover:bg-accent rounded transition-colors"
        >
          <RiAddLine className="w-3.5 h-3.5" />
          Cell
        </button>
        <div className="w-px h-5 bg-border mx-1" />
        <button className="p-1.5 text-muted-foreground hover:bg-accent rounded transition-colors">
          <RiSaveLine className="w-3.5 h-3.5" />
        </button>
        <button className="p-1.5 text-muted-foreground hover:bg-accent rounded transition-colors">
          <RiArrowGoBackLine className="w-3.5 h-3.5" />
        </button>
        <button className="p-1.5 text-muted-foreground hover:bg-accent rounded transition-colors">
          <RiFileDownloadLine className="w-3.5 h-3.5" />
        </button>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <KernelStatus status={kernelStatus} />
          <span className="text-xs text-muted-foreground">Python 3.11 (ipykernel)</span>
        </div>
      </div>

      <div className="px-8 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground">{notebookName}</h1>
            <p className="text-xs text-muted-foreground mt-1">
              {thread ? `${thread.title} — Last saved: May 8, 2026` : 'Last saved: May 8, 2026'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {tags.map((tag) => (
              <span
                key={tag.label}
                className={`text-xs px-2 py-1 bg-${tag.color}-600/10 dark:bg-${tag.color}-500/10 text-${tag.color}-600 dark:text-${tag.color}-400 rounded-full border border-${tag.color}-600/20`}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto py-4 space-y-1">
          {cells.map((cell, index) => (
            <NotebookCellComponent
              key={cell.id}
              cell={cell}
              index={index}
              isSelected={selectedCell === cell.id}
              isRunning={runningCells.has(cell.id)}
              onSelect={() => setSelectedCell(cell.id)}
              onRun={() => runCell(cell.id)}
              onDelete={() => deleteCell(index)}
              onMoveUp={() => moveCell(index, 'up')}
              onMoveDown={() => moveCell(index, 'down')}
              onAddCode={() => addCell(index, 'code')}
              onAddMarkdown={() => addCell(index, 'markdown')}
              onChangeSource={(source) => updateCellSource(index, source)}
              threadId={selectedThreadId}
            />
          ))}

          <div className="flex items-center justify-center gap-2 py-2 opacity-0 hover:opacity-100 transition-opacity">
            <button
              onClick={() => addCell(cells.length - 1, 'code')}
              className="flex items-center gap-1 px-3 py-1 text-xs text-muted-foreground hover:text-muted-foreground hover:bg-accent rounded border border-dashed border-border"
            >
              <RiCodeSSlashLine className="w-3 h-3" />
              Code
            </button>
            <button
              onClick={() => addCell(cells.length - 1, 'markdown')}
              className="flex items-center gap-1 px-3 py-1 text-xs text-muted-foreground hover:text-muted-foreground hover:bg-accent rounded border border-dashed border-border"
            >
              <RiText className="w-3 h-3" />
              Markdown
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function KernelStatus({ status }: { status: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <div
        className={`w-4 h-4 rounded-full ${
          status === 'idle'
            ? 'bg-green-600 dark:bg-green-500'
            : status === 'busy'
            ? 'bg-amber-600 dark:bg-amber-500 animate-pulse'
            : 'bg-destructive'
        }`}
      />
      <span className={`text-xs capitalize ${status === 'idle' ? 'text-green-600 dark:text-green-400' : status === 'busy' ? 'text-amber-600 dark:text-amber-400' : 'text-destructive'}`}>
        {status}
      </span>
    </div>
  );
}

function NotebookCellComponent({
  cell,
  index,
  isSelected,
  isRunning,
  onSelect,
  onRun,
  onDelete,
  onMoveUp,
  onMoveDown,
  onAddCode,
  onAddMarkdown,
  onChangeSource,
  threadId,
}: {
  cell: NotebookCell;
  index: number;
  isSelected: boolean;
  isRunning: boolean;
  onSelect: () => void;
  onRun: () => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onAddCode: () => void;
  onAddMarkdown: () => void;
  onChangeSource: (source: string) => void;
  threadId: string;
}) {
  const [showToolbar, setShowToolbar] = useState(false);
  const [renderMarkdown, setRenderMarkdown] = useState(cell.type === 'markdown');

  if (cell.type === 'markdown' && renderMarkdown) {
    return (
      <div
        className={`group relative px-8 py-2 ${isSelected ? 'bg-primary/10' : ''}`}
        onClick={onSelect}
      >
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-border transition-colors" />
        <div className="ml-12">
          <div className="max-w-none">
            <div className="text-foreground leading-relaxed whitespace-pre-wrap">{cell.source}</div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setRenderMarkdown(false); }}
            className="opacity-0 group-hover:opacity-100 text-[10px] text-muted-foreground/60 hover:text-muted-foreground mt-1"
          >
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`group relative ${isSelected ? 'bg-primary/10' : ''}`}
      onClick={onSelect}
      onMouseEnter={() => setShowToolbar(true)}
      onMouseLeave={() => setShowToolbar(false)}
    >
      {showToolbar && (
        <div className="absolute right-4 top-1 z-10 flex items-center gap-0.5 bg-background border border-border rounded shadow-sm">
          <button onClick={(e) => { e.stopPropagation(); onRun(); }} className="p-1 text-muted-foreground hover:text-green-600 dark:hover:text-green-400 hover:bg-accent rounded">
            <RiPlayLine className="w-3 h-3" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onAddCode(); }} className="p-1 text-muted-foreground hover:bg-accent rounded">
            <RiAddLine className="w-3 h-3" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onMoveUp(); }} className="p-1 text-muted-foreground hover:bg-accent rounded">
            <RiArrowUpSLine className="w-3 h-3" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onMoveDown(); }} className="p-1 text-muted-foreground hover:bg-accent rounded">
            <RiArrowDownSLine className="w-3 h-3" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1 text-muted-foreground hover:text-destructive hover:bg-accent rounded">
            <RiDeleteBinLine className="w-3 h-3" />
          </button>
        </div>
      )}

      <div className="flex">
        <div className="w-24 shrink-0 flex flex-col items-end pr-3 pt-2">
          {cell.type === 'code' && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); onRun(); }}
                className="flex items-center gap-1 text-[11px] text-muted-foreground/60 hover:text-green-600 dark:hover:text-green-400 transition-colors"
              >
                {isRunning ? (
                  <RiLoader4Line className="w-3 h-3 animate-spin text-amber-600 dark:text-amber-400" />
                ) : cell.executionCount ? (
                  <RiCheckboxCircleLine className="w-3 h-3 text-green-600 dark:text-green-400" />
                ) : (
                  <RiPlayLine className="w-3 h-3" />
                )}
                [{cell.executionCount ?? ' '}]
              </button>
              <div className="flex-1 border-r border-border mr-1 mt-1" />
            </>
          )}
          {cell.type === 'markdown' && (
            <button
              onClick={(e) => { e.stopPropagation(); setRenderMarkdown(true); }}
              className="text-[10px] text-muted-foreground/60 hover:text-muted-foreground px-2 py-1"
            >
              Render
            </button>
          )}
        </div>

        <div className="flex-1 min-w-0 pr-4 py-2">
          {cell.type === 'code' ? (
            <div className="border border-border rounded bg-background overflow-hidden">
              <textarea
                value={cell.source}
                onChange={(e) => onChangeSource(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-full p-3 text-[13px] font-mono text-foreground bg-background outline-none resize-none min-h-[60px]"
                style={{ lineHeight: '1.6' }}
                rows={cell.source.split('\n').length + 1}
              />
            </div>
          ) : (
            <div className="border border-border rounded bg-background overflow-hidden">
              <textarea
                value={cell.source}
                onChange={(e) => onChangeSource(e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="w-full p-3 text-[13px] text-foreground bg-background outline-none resize-none min-h-[60px]"
                rows={cell.source.split('\n').length + 1}
              />
            </div>
          )}

          {cell.outputs && cell.outputs.length > 0 && (
            <div className="mt-1 border border-border rounded bg-muted overflow-hidden">
              {cell.outputs.map((output, i) => (
                <CellOutput key={i} output={output} cellIndex={index} threadId={threadId} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CellOutput({ output, cellIndex, threadId }: { output: OutputItem; cellIndex: number; threadId: string }) {
  if (output.output_type === 'stream') {
    return (
      <div className="p-3 text-[12px] font-mono text-muted-foreground whitespace-pre-wrap leading-relaxed">
        {output.text}
      </div>
    );
  }

  if (output.output_type === 'error') {
    return (
      <div className="p-3 text-[12px] font-mono text-destructive bg-destructive/10 whitespace-pre-wrap">
        {output.traceback?.join('\n')}
      </div>
    );
  }

  if (output.output_type === 'execute_result') {
    return (
      <div className="p-3 text-[12px] font-mono text-muted-foreground whitespace-pre-wrap">
        {output.data?.['text/plain']}
      </div>
    );
  }

  if (output.output_type === 'display_data') {
    if (threadId === 'rt-1') {
      if (output.data?.['image/png'] === 'umap') return <UMAPPlot />;
      if (output.data?.['image/png'] === 'composition') return <CompositionChart />;
      if (output.data?.['image/png'] === 'deg_table') return <DEGTable />;
    }
  }

  return null;
}

function UMAPPlot() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const chartTooltipStyle = {
    background: isDark ? '#1e1e1e' : '#ffffff',
    border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'),
    fontSize: 11,
    color: isDark ? '#a3a3a3' : '#737373',
  };

  const data = Array.from({ length: 300 }, (_, i) => {
    const cluster = Math.floor(Math.random() * 8);
    const responder = Math.random() > 0.5;
    return {
      x: (cluster % 4) * 3 + Math.random() * 2.5 - 1.25,
      y: Math.floor(cluster / 4) * 3 + Math.random() * 2.5 - 1.25,
      cluster,
      responder,
    };
  });

  return (
    <div className="p-3">
      <div className="text-[10px] text-muted-foreground mb-2 font-medium">UMAP Visualization</div>
      <ResponsiveContainer width="100%" height={250}>
        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
          <XAxis type="number" dataKey="x" tick={{ fontSize: 10 }} stroke={chartAxis} />
          <YAxis type="number" dataKey="y" tick={{ fontSize: 10 }} stroke={chartAxis} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Scatter data={data}>
            {data.map((entry, index) => (
              <RechartsCell
                key={index}
                fill={
                  entry.responder
                    ? `hsl(${200 + entry.cluster * 20}, 70%, ${isDark ? 60 : 55}%)`
                    : `hsl(${0 + entry.cluster * 15}, 70%, ${isDark ? 60 : 55}%)`
                }
                fillOpacity={0.6}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
      <div className="flex items-center gap-3 mt-2">
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 rounded-full bg-sky-400" />
          <span className="text-[10px] text-muted-foreground">Responder</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-4 h-4 rounded-full bg-red-400" />
          <span className="text-[10px] text-muted-foreground">Non-responder</span>
        </div>
      </div>
    </div>
  );
}

function CompositionChart() {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const chartTooltipStyle = {
    background: isDark ? '#1e1e1e' : '#ffffff',
    border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'),
    fontSize: 11,
    color: isDark ? '#a3a3a3' : '#737373',
  };

  return (
    <div className="p-3">
      <div className="text-[10px] text-muted-foreground mb-2 font-medium">Cell Type Composition (%)</div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={compositionData} margin={{ top: 5, right: 20, bottom: 20, left: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
          <XAxis dataKey="cellType" tick={{ fontSize: 10 }} stroke={chartAxis} angle={-15} textAnchor="end" />
          <YAxis tick={{ fontSize: 10 }} stroke={chartAxis} />
          <Tooltip contentStyle={chartTooltipStyle} />
          <Bar dataKey="responder" fill="#38bdf8" name="Responder" radius={[2, 2, 0, 0]} />
          <Bar dataKey="nonResponder" fill="#fb7185" name="Non-responder" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

function DEGTable() {
  return (
    <div className="p-3">
      <div className="text-[10px] text-muted-foreground mb-2 font-medium">Top DEGs (Non-responder vs Responder)</div>
      <div className="overflow-x-auto">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1 px-2 text-muted-foreground font-medium">Gene</th>
              <th className="text-right py-1 px-2 text-muted-foreground font-medium">log2FC</th>
              <th className="text-right py-1 px-2 text-muted-foreground font-medium">p-adj</th>
            </tr>
          </thead>
          <tbody>
            {degData.map((row) => (
              <tr key={row.gene} className="border-b border-border">
                <td className="py-1 px-2 font-mono text-muted-foreground">{row.gene}</td>
                <td className="py-1 px-2 text-right font-mono text-muted-foreground">{row.log2fc.toFixed(2)}</td>
                <td className="py-1 px-2 text-right font-mono text-muted-foreground">1e-{row.negLogP}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
