export interface Workspace {
  id: string;
  name: string;
  type: 'personal' | 'team';
  role: 'Admin' | 'Editor' | 'Viewer';
}

export interface ResearchThread {
  id: string;
  title: string;
  status: 'active' | 'completed' | 'archived';
  lastUpdated: string;
  assayType: 'scRNA-seq' | 'Bulk RNA-seq' | 'Spatial transcriptomics' | 'Multi-omics';
  hypothesis?: string;
  confidence?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'ai';
  content: string;
  timestamp: string;
  analysisSteps?: AnalysisStep[];
  isStreaming?: boolean;
}

export interface AnalysisStep {
  id: number;
  label: string;
  status: 'pending' | 'running' | 'completed' | 'error';
}

export interface NotebookCell {
  id: string;
  type: 'code' | 'markdown';
  content: string;
  output?: string;
  executionCount?: number;
}

export interface EvidenceItem {
  id: string;
  category: 'cell' | 'gene' | 'pathway' | 'cohort' | 'output';
  name: string;
  description: string;
  source: string;
  value?: string;
  confidence?: number;
}

export interface NotebookExplanation {
  cellId: string;
  cellNumber: number;
  type: 'code' | 'markdown';
  explanation: string;
  issues: string[];
  recommendations: string[];
}

export interface LiteratureRef {
  id: string;
  title: string;
  authors: string;
  year: number;
  journal: string;
  relevance: number;
  doi?: string;
}

export interface AnalysisResult {
  id: string;
  title: string;
  method: string;
  parameters: Record<string, string>;
  plotType?: string;
  findings: string[];
}

export interface PredictionResult {
  id: string;
  category: string;
  prediction: string;
  confidence: number;
  evidence: string[];
  caveats: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  members: number;
  files: number;
  notebooks: number;
  lastUpdated: string;
  assayType: string;
}

export interface CatalogItem {
  id: string;
  name: string;
  type: string;
  size: string;
  labels: string[];
  source: 'Home' | 'Core' | 'Cloud storage';
  created: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  modified: string;
  source: 'Home' | 'Core' | 'Cloud storage';
}

export interface ThreadOverview {
  objective: string;
  hypothesis: string;
  conclusion: string;
  novelty: string;
  confidence: number;
  caveat: string;
}

export interface ThreadDataInfo {
  modality: string;
  cells?: string;
  genes?: string;
  samples: string;
  groups: string;
  platform: string;
  qualityBars: { label: string; value: number }[];
  files: { name: string; size: string }[];
}

export const workspaces: Workspace[] = [
  { id: 'ws-1', name: 'Personal', type: 'personal', role: 'Admin' },
  { id: 'ws-2', name: 'Melanoma Research Team', type: 'team', role: 'Admin' },
  { id: 'ws-3', name: 'Immunology Lab', type: 'team', role: 'Editor' },
  { id: 'ws-4', name: 'Spatial Biology Consortium', type: 'team', role: 'Viewer' },
];

export const researchThreads: ResearchThread[] = [
  {
    id: 'rt-1',
    title: 'Melanoma treatment resistance: cell populations',
    status: 'active',
    lastUpdated: '2 min ago',
    assayType: 'scRNA-seq',
    hypothesis: 'Exhausted CD8+ T cells and macrophage infiltration drive anti-PD-1 resistance',
    confidence: 0.72,
  },
  {
    id: 'rt-2',
    title: 'Bulk RNA-seq: responder vs non-responder',
    status: 'completed',
    lastUpdated: '3 hours ago',
    assayType: 'Bulk RNA-seq',
    hypothesis: 'IFN-gamma response signature predicts treatment outcome',
    confidence: 0.85,
  },
  {
    id: 'rt-3',
    title: 'Spatial transcriptomics of tumor margin',
    status: 'active',
    lastUpdated: '1 day ago',
    assayType: 'Spatial transcriptomics',
    hypothesis: 'Tumor-stroma boundary contains immunosuppressive niches',
    confidence: 0.68,
  },
  {
    id: 'rt-4',
    title: 'Multi-omics integration: proteomics + scRNA-seq',
    status: 'archived',
    lastUpdated: '2 weeks ago',
    assayType: 'Multi-omics',
    hypothesis: 'Integrated proteotranscriptomic signatures reveal novel immune evasion mechanisms',
    confidence: 0.61,
  },
  {
    id: 'rt-5',
    title: 'Neuroplasticity vs ANN weight updates',
    status: 'completed',
    lastUpdated: '1 week ago',
    assayType: 'scRNA-seq',
    hypothesis: 'Synaptic plasticity gene expression patterns mirror gradient descent dynamics',
    confidence: 0.54,
  },
];

export const chatMessages: Record<string, ChatMessage[]> = {
  'rt-1': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'What cell populations drive resistance in this melanoma treatment dataset?',
      timestamp: '10:23 AM',
    },
    {
      id: 'msg-2',
      role: 'ai',
      content: 'I will analyze your melanoma scRNA-seq dataset to identify cell populations associated with treatment resistance. Let me run a comprehensive research workflow.',
      timestamp: '10:23 AM',
      analysisSteps: [
        { id: 1, label: 'Ingesting dataset metadata', status: 'completed' },
        { id: 2, label: 'Searching Talk2Data for similar studies', status: 'completed' },
        { id: 3, label: 'Identifying known resistance markers', status: 'completed' },
        { id: 4, label: 'Running cell annotation pipeline', status: 'running' },
        { id: 5, label: 'Performing DEG analysis', status: 'pending' },
        { id: 6, label: 'Generating hypothesis & report', status: 'pending' },
      ],
    },
    {
      id: 'msg-3',
      role: 'ai',
      content: '**Dataset detected:** single-cell RNA-seq (10x Genomics)\n**Samples:** 12,847 cells from 4 patients (2 responders, 2 non-responders)\n**Key finding:** Non-responder samples show significantly higher proportions of exhausted CD8+ T cells (42% vs 18%) and M2 macrophages (28% vs 12%).',
      timestamp: '10:25 AM',
      analysisSteps: [
        { id: 1, label: 'Ingesting dataset metadata', status: 'completed' },
        { id: 2, label: 'Searching Talk2Data for similar studies', status: 'completed' },
        { id: 3, label: 'Identifying known resistance markers', status: 'completed' },
        { id: 4, label: 'Running cell annotation pipeline', status: 'completed' },
        { id: 5, label: 'Performing DEG analysis', status: 'completed' },
        { id: 6, label: 'Generating hypothesis & report', status: 'running' },
      ],
    },
    {
      id: 'msg-4',
      role: 'ai',
      content: '**Hypothesis:** Exhausted CD8+ T cells and macrophage inflammatory signaling create an immunosuppressive microenvironment that drives anti-PD-1 resistance in melanoma.\n\n**Evidence:**\n- PDCD1, HAVCR2, LAG3 upregulated in non-responder CD8+ T cells\n- CCL2, CCL3, MRC1 enriched in non-responder macrophages\n- Tumor cells show higher IFIT1, IFIT3 interferon response\n\n**Similar profiles in Talk2Data:** Enriched in anti-PD-1 treated melanoma non-responder cohorts (GSE123813, GSE145286).\n\n**Prediction:** Possible immune-resistant phenotype. **Confidence: 0.72**',
      timestamp: '10:27 AM',
    },
    {
      id: 'msg-5',
      role: 'user',
      content: 'Explain the exhausted CD8+ T-cell cluster in more detail.',
      timestamp: '10:30 AM',
    },
    {
      id: 'msg-6',
      role: 'ai',
      content: '**Cluster 7: Exhausted CD8+ T cells**\n\n**Size:** 2,341 cells (18.2% of total)\n\n**Top markers:**\n- PDCD1 (PD-1): log2FC = 3.42, p-adj < 1e-50\n- HAVCR2 (TIM-3): log2FC = 2.89, p-adj < 1e-45\n- LAG3: log2FC = 2.76, p-adj < 1e-40\n- TOX: log2FC = 2.15, p-adj < 1e-30\n- ENTPD1 (CD39): log2FC = 1.98, p-adj < 1e-25\n\n**Functional signature:**\n- T-cell exhaustion score: 0.84 (high)\n- Cytotoxicity score: 0.31 (low)\n- Proliferation score: 0.22 (low)\n\n**Comparison:** This cluster is 2.3x more abundant in non-responders vs responders (42% vs 18%). The exhaustion signature correlates with poor clinical outcome in Talk2Data reference cohorts.',
      timestamp: '10:31 AM',
    },
  ],
  'rt-2': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'Analyze this notebook and tell me whether the DEG analysis is valid.',
      timestamp: '9:00 AM',
    },
    {
      id: 'msg-2',
      role: 'ai',
      content: 'I will review your bulk RNA-seq notebook for statistical validity, batch effects, and methodological issues. Let me run a comprehensive audit.',
      timestamp: '9:00 AM',
      analysisSteps: [
        { id: 1, label: 'Ingesting notebook and metadata', status: 'completed' },
        { id: 2, label: 'Checking sample metadata completeness', status: 'completed' },
        { id: 3, label: 'Inspecting normalization and batch structure', status: 'completed' },
        { id: 4, label: 'Validating DEG method and parameters', status: 'completed' },
        { id: 5, label: 'Cross-referencing with Talk2Data cohorts', status: 'completed' },
      ],
    },
    {
      id: 'msg-3',
      role: 'ai',
      content: '**Dataset detected:** Bulk RNA-seq\n**Groups compared:** Responder vs Non-responder\n**DEG method:** DESeq2 (Wald test)\n\n**Issue found:** Batch correction was not applied before DEG. This can confound treatment effect with batch effect.\n\n**Affected samples:** 3 of 12 samples are missing batch IDs, making it difficult to disentangle batch from treatment.\n\n**Suggested fix:**\n1. Annotate missing batch IDs from sample metadata\n2. Run ComBat-seq or limma removeBatchEffect first\n3. Re-run PCA to verify batch independence\n4. Re-run DEG after integration\n\n**Recommended tool:** BBrowserX Pro DEG + pathway analysis',
      timestamp: '9:02 AM',
    },
    {
      id: 'msg-4',
      role: 'user',
      content: 'What about the IFN-gamma signature they found? Is that real?',
      timestamp: '9:05 AM',
    },
    {
      id: 'msg-5',
      role: 'ai',
      content: '**IFN-gamma signature assessment:**\n\n**Result:** The IFN-gamma response pathway is indeed significantly enriched in responders (GSEA NES = 2.1, FDR q = 0.003).\n\n**Validation:**\n- Leading edge genes: IFNG, CXCL9, CXCL10, IDO1, STAT1 — all canonical IFN-gamma targets\n- This is biologically plausible: IFN-gamma signaling promotes antigen presentation and T cell recruitment\n- Similar findings in Talk2Data: 3/5 anti-PD-1 melanoma cohorts show IFN-gamma enrichment in responders\n\n**Caveats:**\n- Without batch correction, some signal may be driven by patient-level variation\n- Pseudobulk approach (aggregating to patient level) would strengthen the claim\n- AUC = 0.81 for response prediction is decent but needs independent validation\n\n**Verdict:** The IFN-gamma signal is likely real, but the current analysis is not fully rigorous. Batch correction is needed before publication.',
      timestamp: '9:07 AM',
    },
    {
      id: 'msg-6',
      role: 'user',
      content: 'Can you suggest a corrected analysis pipeline?',
      timestamp: '9:10 AM',
    },
    {
      id: 'msg-7',
      role: 'ai',
      content: '**Corrected analysis pipeline:**\n\n**Step 1:** Batch annotation\n- Impute missing batch IDs using sequencing date + library prep method\n- Verify with PCA: samples should cluster by treatment, not batch\n\n**Step 2:** Normalization + batch correction\n- Use ComBat-seq (preserves integer counts for DESeq2)\n- Alternative: limma-voom + removeBatchEffect\n\n**Step 3:** Pseudobulk DEG\n- Aggregate counts per patient per group\n- Run DESeq2 with design: ~ batch + response_status\n- This accounts for patient-level replication (n=4 biological replicates minimum)\n\n**Step 4:** Pathway validation\n- Re-run GSEA on corrected DEGs\n- Cross-reference with Hallmark + Reactome gene sets\n- Validate IFN-gamma signature in independent Talk2Data cohorts\n\n**Step 5:** Response prediction\n- Train elastic net classifier on batch-corrected expression\n- 5-fold cross-validation, stratified by patient\n- Report AUC with confidence intervals\n\n**Estimated time:** ~2 hours in BioStudio notebook. I can generate the code cells for you.',
      timestamp: '9:12 AM',
    },
  ],
  'rt-3': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'What spatial neighborhoods are associated with immune exclusion in the tumor margin?',
      timestamp: 'Yesterday',
    },
    {
      id: 'msg-2',
      role: 'ai',
      content: 'I will analyze your 10x Visium spatial transcriptomics data to identify immune-excluded neighborhoods at the tumor margin. Running spatial analysis workflow.',
      timestamp: 'Yesterday',
      analysisSteps: [
        { id: 1, label: 'Loading spatial AnnData object', status: 'completed' },
        { id: 2, label: 'Annotating spatial regions', status: 'completed' },
        { id: 3, label: 'Running neighborhood enrichment (Squidpy)', status: 'completed' },
        { id: 4, label: 'Identifying spatially variable genes', status: 'completed' },
        { id: 5, label: 'Correlating neighborhoods with clinical outcome', status: 'completed' },
      ],
    },
    {
      id: 'msg-3',
      role: 'ai',
      content: '**Spatial analysis results:**\n\n**Region annotation:**\n- Tumor core: 34% of spots\n- Invasive margin: 28% of spots\n- Stroma: 22% of spots\n- Immune niche: 16% of spots\n\n**Key neighborhood finding:**\nThe invasive margin contains a distinct neighborhood of CAFs + M2 macrophages + exhausted T cells that spatially colocalize (Moran\'s I = 0.62). This neighborhood is associated with immune exclusion and poor response.\n\n**Spatially variable genes:**\n- COL1A1, COL3A1 (stroma boundary)\n- CXCL12, CCL18 (immune exclusion niche)\n- IFNG, GZMB (sparse in margin, enriched in core)\n\n**Prediction:** Immune-excluded phenotype characterized by stromal barrier at invasive margin.',
      timestamp: 'Yesterday',
    },
    {
      id: 'msg-4',
      role: 'user',
      content: 'What is the CAF + M2 macrophage neighborhood doing functionally? What signals are they exchanging?',
      timestamp: 'Yesterday',
    },
    {
      id: 'msg-5',
      role: 'ai',
      content: '**CAF + M2 Macrophage Neighborhood: Functional Analysis**\n\n**Cell-cell communication (CellChat analysis):**\n\n**Key ligand-receptor pairs:**\n- CAF → Macrophage: **CSF1 → CSF1R** (macrophage survival & M2 polarization)\n- CAF → T cell: **CXCL12 → CXCR4** (T cell trapping at margin)\n- Macrophage → CAF: **TGFβ1 → TGFBR2** (fibroblast activation)\n- Macrophage → T cell: **PD-L1 → PD-1** (T cell inhibition)\n- CAF → T cell: **JAG1 → NOTCH3** (exhaustion signaling)\n\n**Functional consequence:**\n1. CAFs recruit and polarize macrophages to M2 phenotype via CSF1\n2. M2 macrophages reinforce CAF activation via TGFβ (positive feedback loop)\n3. Together they create a physical + signaling barrier:\n   - ECM deposition (COL1A1, COL3A1, FN1) → physical barrier\n   - CXCL12 gradient → traps T cells at margin, preventing infiltration\n   - PD-L1 expression → functionally inhibits trapped T cells\n\n**Therapeutic implication:** Dual targeting of CAFs (FGFR inhibitor) + macrophages (CSF1R inhibitor) may disrupt this niche and enable T cell infiltration. This combination is being tested in NCT04571980.',
      timestamp: 'Yesterday',
    },
    {
      id: 'msg-6',
      role: 'user',
      content: 'How does this compare to the scRNA-seq findings from the other thread?',
      timestamp: 'Yesterday',
    },
    {
      id: 'msg-7',
      role: 'ai',
      content: '**Cross-modal comparison: Spatial vs scRNA-seq**\n\n**Consistent findings:**\n- Both show M2 macrophage enrichment in non-responders (spatial: 28% at margin, scRNA-seq: 28% of dissociated cells)\n- Both identify exhausted CD8+ T cells as key (spatial: trapped at margin, scRNA-seq: cluster 7)\n- PD-L1 / PD-1 axis implicated in both modalities\n\n**Spatial data adds:**\n- **Geographic context:** T cells are physically excluded at the margin — not absent, just blocked\n- **CAF role:** Spatial data reveals CAFs as the organizing cell type — missed in scRNA-seq because CAFs are under-represented after dissociation\n- **Feedback loop:** The CAF → M2 → TGFβ → CAF loop is only detectable with spatial information\n\n**scRNA-seq adds:**\n- **Higher resolution gene expression:** Sub-cluster analysis of exhausted T cells (PDCD1+/HAVCR2+ vs PDCD1+/TCF7+ progenitor-exhausted)\n- **TCR clonality:** Shared clonotypes between margin and core suggest T cells attempt infiltration but get trapped\n\n**Integrated conclusion:** The immune-excluded phenotype is driven by a CAF-organized stromal barrier at the tumor margin that recruits and polarizes M2 macrophages. T cells are present but functionally suppressed and physically trapped. This resolves the apparent paradox where scRNA-seq shows T cell exhaustion while spatial data shows exclusion — they are two aspects of the same mechanism.',
      timestamp: 'Yesterday',
    },
  ],
  'rt-4': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'Integrate the proteomics and scRNA-seq data to find novel immune evasion markers.',
      timestamp: '2 weeks ago',
    },
    {
      id: 'msg-2',
      role: 'ai',
      content: 'I will perform a multi-omics integration of your CITE-seq (protein + RNA) dataset to identify concordant and discordant markers of immune evasion. Starting integration workflow.',
      timestamp: '2 weeks ago',
      analysisSteps: [
        { id: 1, label: 'Loading CITE-seq AnnData (RNA + ADT)', status: 'completed' },
        { id: 2, label: 'Running WNN integration (Seurat v5)', status: 'completed' },
        { id: 3, label: 'Comparing RNA vs protein marker concordance', status: 'completed' },
        { id: 4, label: 'Identifying protein-only evasion markers', status: 'completed' },
        { id: 5, label: 'Cross-referencing with Talk2Data', status: 'completed' },
      ],
    },
    {
      id: 'msg-3',
      role: 'ai',
      content: '**Multi-omics integration results:**\n\n**Dataset:** CITE-seq (10x Genomics) — 8,432 cells, 224 ADT antibodies + 33,694 genes\n**Integration method:** Weighted Nearest Neighbors (WNN)\n\n**Key finding: RNA-protein discordance in immune evasion**\n\nMost markers show concordant RNA and protein expression (Pearson r = 0.87 across ADT-gene pairs). However, **3 key immune evasion markers show protein-only upregulation:**\n\n1. **CD47** — Protein: 2.8x higher in non-responders (p < 1e-12), RNA: no significant change\n   - "Don\'t eat me" signal, blocks macrophage phagocytosis\n   - Post-transcriptional regulation suspected (miR-133a stabilizes mRNA selectively)\n\n2. **CD276 (B7-H3)** — Protein: 1.9x higher in non-responders (p < 1e-8), RNA: marginal change\n   - Co-stimulatory/inhibitory immune checkpoint\n   - Known to be regulated by protein stability, not transcription\n\n3. **SIGLEC10** — Protein: 1.7x higher on macrophages in non-responders, RNA: unchanged\n   - Binds CD24 on tumor cells → suppresses macrophage-mediated clearance\n   - Part of the CD24-SIGLEC10 "don\'t eat me" axis\n\n**Implication:** RNA-only analysis misses critical immune evasion mechanisms. Protein-level profiling is essential for comprehensive immune checkpoint assessment.',
      timestamp: '2 weeks ago',
    },
    {
      id: 'msg-4',
      role: 'user',
      content: 'Which of these protein-only markers would be the best therapeutic target?',
      timestamp: '2 weeks ago',
    },
    {
      id: 'msg-5',
      role: 'ai',
      content: '**Therapeutic target ranking (protein-only markers):**\n\n**1. CD47 (Highest priority)**\n- **Druggability:** Anti-CD47 antibodies (magrolimab) in Phase III trials\n- **Mechanism:** Unblocks macrophage phagocytosis → tumor clearance\n- **Evidence:** 2.8x protein overexpression in NR is the largest effect size\n- **Risk:** On-target toxicity (anemia from RBC binding) — next-gen SIRPα-Fc fusions mitigate this\n- **Combinability:** Anti-CD47 + anti-PD-1 shows synergy in preclinical models\n\n**2. CD276 / B7-H3 (Medium priority)**\n- **Druggability:** Anti-B7-H3 ADCs (m276-SL-PBD) in Phase I/II\n- **Mechanism:** Direct tumor cell killing + immune modulation\n- **Evidence:** 1.9x overexpression, moderate effect\n- **Advantage:** Tumor-selective expression limits on-target toxicity\n\n**3. SIGLEC10 (Exploratory)**\n- **Druggability:** Anti-SIGLEC10 antibodies in preclinical stage only\n- **Mechanism:** Disrupts CD24-SIGLEC10 "don\'t eat me" axis\n- **Evidence:** 1.7x overexpression on macrophages (not tumor cells)\n- **Challenge:** Targeting a receptor on immune cells is less established\n\n**Recommendation:** Prioritize CD47 as combination partner with anti-PD-1. The 2.8x protein-only upregulation is the strongest signal, and clinical-grade therapeutics already exist. Use BioStudio ML notebook to simulate combination response prediction.',
      timestamp: '2 weeks ago',
    },
  ],
  'rt-5': [
    {
      id: 'msg-1',
      role: 'user',
      content: 'Can you compare synaptic plasticity gene expression patterns to artificial neural network weight update dynamics?',
      timestamp: '1 week ago',
    },
    {
      id: 'msg-2',
      role: 'ai',
      content: 'This is an interdisciplinary question spanning neuroscience and machine learning. Let me analyze your scRNA-seq dataset of cortical neurons alongside a simulated ANN training trajectory.',
      timestamp: '1 week ago',
      analysisSteps: [
        { id: 1, label: 'Loading neuronal scRNA-seq dataset', status: 'completed' },
        { id: 2, label: 'Identifying synaptic plasticity gene programs', status: 'completed' },
        { id: 3, label: 'Simulating ANN training with backpropagation', status: 'completed' },
        { id: 4, label: 'Computing trajectory alignment (Dynamic Time Warping)', status: 'completed' },
        { id: 5, label: 'Generating cross-domain analysis', status: 'completed' },
      ],
    },
    {
      id: 'msg-3',
      role: 'ai',
      content: '**Cross-domain analysis: Neuroplasticity vs ANN weight updates**\n\n**Dataset:** Mouse primary visual cortex scRNA-seq — 6,214 neurons, 28,491 genes\n**Plasticity genes identified:** 342 genes in 5 programs (Hebbian, homeostatic, spike-timing-dependent, neuromodulatory, structural)\n\n**Key findings:**\n\n1. **Hebbian plasticity ↔ Backpropagation gradient:**\n   - Gene program: CAMK2A, CREB1, EGR1, ARC, FOS — shows activity-dependent upregulation\n   - ANN analog: Weight updates proportional to activation × error signal\n   - Alignment score: **0.71** (moderate, DTW distance)\n\n2. **Homeostatic scaling ↔ Learning rate decay:**\n   - Gene program: TNFα, ARC (scaling), GRIA2 internalization\n   - ANN analog: Learning rate schedulers (cosine annealing, step decay)\n   - Alignment score: **0.83** (strong)\n\n3. **Spike-timing-dependent ↔ Attention weight updates:**\n   - Gene program: NMDAR-dependent (GRIN1, GRIN2B), CaMKII autophosphorylation\n   - ANN analog: Transformer attention weight updates\n   - Alignment score: **0.45** (weak — biology is temporally precise, attention is not)\n\n**Conclusion:** Homeostatic scaling shows the strongest analogy to ANN learning rate scheduling. Hebbian plasticity partially maps to gradient descent but biology uses local learning rules (no backprop). STDP does not map well to current ANN architectures.\n\n**Confidence: 0.54** — This is a speculative analysis. The analogies are conceptual, not mechanistic. Biological plasticity is far more complex than any current ANN training rule.',
      timestamp: '1 week ago',
    },
    {
      id: 'msg-4',
      role: 'user',
      content: 'What would a biologically-inspired ANN training rule look like based on these findings?',
      timestamp: '1 week ago',
    },
    {
      id: 'msg-5',
      role: 'ai',
      content: '**Biologically-inspired training rule proposal:**\n\nBased on the three plasticity programs with strongest ANN analogies:\n\n**1. Homeostatic regularization (from homeostatic scaling)**\n- After each batch, normalize weight magnitudes toward a target distribution\n- Prevents catastrophic forgetting and maintains network stability\n- Implementation: Weight normalization + EWC-like penalty\n\n**2. Local Hebbian fine-tuning (from Hebbian plasticity)**\n- In addition to backprop, add a local weight update: Δw_ij ∝ a_i × a_j\n- Applied only in the final fine-tuning phase\n- Acts as a regularizer that encourages biologically plausible representations\n\n**3. Multi-timescale learning rate (from STDP temporal dynamics)**\n- Fast component: Standard backprop updates (ms timescale)\n- Slow component: Homeostatic drift (hours timescale)\n- Ultra-slow: Structural plasticity — add/prune connections (days timescale)\n\n**Implementation sketch:**\n```python\nfor epoch in range(n_epochs):\n    # Fast: backprop\n    loss.backward()\n    # Local: Hebbian update on last layer\n    W_last += lr_hebb * (activations.T @ activations)\n    # Slow: homeostatic normalization\n    if epoch % 100 == 0:\n        W = W * target_norm / W.norm()\n    # Ultra-slow: structural pruning\n    if epoch % 1000 == 0:\n        prune_small_weights(threshold=1e-4)\n```\n\n**Caveat:** This is speculative. The mapping between biological and artificial learning is an active area of research. The proposed rule needs empirical validation on standard benchmarks.',
      timestamp: '1 week ago',
    },
  ],
};

export const notebookCells: Record<string, NotebookCell[]> = {
  'rt-1': [
    {
      id: 'cell-1',
      type: 'markdown',
      content: '# Melanoma scRNA-seq Analysis: Treatment Resistance',
    },
    {
      id: 'cell-2',
      type: 'code',
      content: `import scanpy as sc\nimport pandas as pd\n\n# Load the dataset\nadata = sc.read_h5ad('melanoma_scRNAseq.h5ad')\nprint(f"Dataset shape: {adata.shape}")`,
      output: 'Dataset shape: (12847, 33694)',
      executionCount: 1,
    },
    {
      id: 'cell-3',
      type: 'code',
      content: `sc.pp.normalize_total(adata, target_sum=1e4)\nsc.pp.log1p(adata)\nsc.pp.highly_variable_genes(adata, n_top_genes=2000)\n\nsc.tl.pca(adata, svd_solver='arpack')\nsc.pp.neighbors(adata, n_neighbors=10, n_pcs=40)\nsc.tl.umap(adata)\nsc.tl.leiden(adata, resolution=0.8)`,
      output: '',
      executionCount: 2,
    },
    {
      id: 'cell-4',
      type: 'code',
      content: `sc.pl.umap(adata, color=['leiden', 'response_status', 'PDCD1', 'CD8A'],\n           ncols=2, wspace=0.3)`,
      output: '<UMAP plot rendered>',
      executionCount: 3,
    },
  ],
  'rt-2': [
    {
      id: 'cell-1',
      type: 'markdown',
      content: '# Bulk RNA-seq: Responder vs Non-responder DEG Analysis',
    },
    {
      id: 'cell-2',
      type: 'code',
      content: `import pandas as pd\nfrom pydeseq2 import DESeq2\n\n# Load count matrix and metadata\ncounts = pd.read_csv('melanoma_bulk_counts.csv', index_col=0)\nmetadata = pd.read_csv('sample_metadata.csv', index_col=0)\nprint(f"Samples: {counts.shape[1]}, Genes: {counts.shape[0]}")\nprint(f"Responders: {(metadata['response'] == 'R').sum()}, Non-responders: {(metadata['response'] == 'NR').sum()}")`,
      output: 'Samples: 12, Genes: 58412\nResponders: 6, Non-responders: 6',
      executionCount: 1,
    },
    {
      id: 'cell-3',
      type: 'code',
      content: `# Run DESeq2\ndds = DESeq2(counts.T, metadata, design='~ response')\ndds.run_deseq()\nresults = dds.get_results()\nsignificant = results[(results['padj'] < 0.05) & (abs(results['log2FoldChange']) > 1)]\nprint(f"Significant DEGs: {len(significant)}")`,
      output: 'Significant DEGs: 2104',
      executionCount: 2,
    },
    {
      id: 'cell-4',
      type: 'code',
      content: `# GSEA on DEG results\nimport gseapy as gp\nranked = results[['log2FoldChange']].sort_values('log2FoldChange', ascending=False)\npre_res = gp.prerank(rnk=ranked, gene_sets='MSigDB_Hallmark_2020', outdir=None)\nprint("Top enriched pathways in responders:")\nfor term in pre_res.res2d.head(5).index:\n    row = pre_res.res2d.loc[term]\n    print(f"  {term}: NES={row['NES']:.2f}, FDR={row['FDR q-val']:.4f}")`,
      output: 'Top enriched pathways in responders:\n  HALLMARK_INTERFERON_GAMMA_RESPONSE: NES=2.10, FDR=0.0030\n  HALLMARK_INFLAMMATORY_RESPONSE: NES=1.87, FDR=0.0081\n  HALLMARK_IL6_JAK_STAT3_SIGNALING: NES=1.72, FDR=0.0142',
      executionCount: 3,
    },
  ],
  'rt-3': [
    {
      id: 'cell-1',
      type: 'markdown',
      content: '# Spatial Transcriptomics: Tumor Margin Analysis',
    },
    {
      id: 'cell-2',
      type: 'code',
      content: `import scanpy as sc\nimport squidpy as sq\n\n# Load spatial data\nadata = sc.read_h5ad('tumor_margin_visium.h5ad')\nprint(f"Spots: {adata.shape[0]}, Genes: {adata.shape[1]}")\nprint(f"Tissue sections: {adata.obs['section_id'].nunique()}")`,
      output: 'Spots: 4218, Genes: 33538\nTissue sections: 2',
      executionCount: 1,
    },
    {
      id: 'cell-3',
      type: 'code',
      content: `# Annotate spatial regions\nsq.pl.spatial_scatter(adata, color='region', shape=None)\nprint(adata.obs['region'].value_counts())`,
      output: 'Tumor core: 1434 (34.0%)\nInvasive margin: 1181 (28.0%)\nStroma: 928 (22.0%)\nImmune niche: 675 (16.0%)',
      executionCount: 2,
    },
    {
      id: 'cell-4',
      type: 'code',
      content: `# Neighborhood enrichment analysis\nsq.gr.nhood_enrichment(adata, cluster_key='cell_type')\nsq.gr.spatial_autocorr(adata, mode='moran')\n\n# Top spatially variable genes\ntop_svg = adata.uns['moranI'].head(20)\nprint("Top spatially variable genes:")\nprint(top_svg[['I', 'pval_norm']])`,
      output: 'Top spatially variable genes:\nCOL1A1: I=0.72, p=1.2e-45\nCOL3A1: I=0.68, p=3.4e-41\nCXCL12: I=0.62, p=8.7e-38\nCCL18: I=0.58, p=2.1e-34',
      executionCount: 3,
    },
  ],
};

export const literatureRefs: Record<string, LiteratureRef[]> = {
  'rt-1': [
    {
      id: 'lit-1',
      title: 'Single-cell profiling reveals immune suppression in anti-PD-1 resistant melanoma',
      authors: 'Jerby-Arnon et al.',
      year: 2018,
      journal: 'Cell',
      relevance: 0.95,
      doi: '10.1016/j.cell.2018.09.006',
    },
    {
      id: 'lit-2',
      title: 'T cell exhaustion in cancer: mechanisms and therapeutic opportunities',
      authors: 'Thommen & Schumacher',
      year: 2018,
      journal: 'Nature Reviews Cancer',
      relevance: 0.92,
      doi: '10.1038/s41568-018-0044-5',
    },
    {
      id: 'lit-3',
      title: 'Macrophage-mediated immune suppression in the tumor microenvironment',
      authors: 'DeNardo & Ruffell',
      year: 2019,
      journal: 'Cancer Immunology Research',
      relevance: 0.88,
      doi: '10.1158/2326-6066.CIR-18-0503',
    },
    {
      id: 'lit-4',
      title: 'Interferon signaling in tumor cells shapes the immune microenvironment',
      authors: 'Benci et al.',
      year: 2019,
      journal: 'Nature Medicine',
      relevance: 0.84,
      doi: '10.1038/s41591-019-0600-2',
    },
    {
      id: 'lit-5',
      title: 'Dissecting the tumor myeloid compartment reveals rare activating antigen-presenting cells',
      authors: 'Maier et al.',
      year: 2020,
      journal: 'Cancer Cell',
      relevance: 0.76,
      doi: '10.1016/j.ccell.2020.06.009',
    },
  ],
  'rt-2': [
    {
      id: 'lit-1',
      title: 'Limma powers differential expression analyses for RNA-sequencing and microarray studies',
      authors: 'Ritchie et al.',
      year: 2015,
      journal: 'Nucleic Acids Research',
      relevance: 0.94,
    },
    {
      id: 'lit-2',
      title: 'A scaling normalization method for differential expression analysis of RNA-seq data',
      authors: 'Robinson & Oshlack',
      year: 2010,
      journal: 'Genome Biology',
      relevance: 0.89,
    },
    {
      id: 'lit-3',
      title: 'ComBat-seq: batch adjustment for RNA-seq count data',
      authors: 'Zhang et al.',
      year: 2020,
      journal: 'Bioinformatics',
      relevance: 0.96,
    },
    {
      id: 'lit-4',
      title: 'IFN-gamma-related mRNA profile predicts clinical response to anti-PD-1 therapy',
      authors: 'Ayers et al.',
      year: 2017,
      journal: 'Journal of Clinical Investigation',
      relevance: 0.91,
      doi: '10.1172/JCI91190',
    },
  ],
  'rt-3': [
    {
      id: 'lit-1',
      title: 'Spatial transcriptomics and in situ sequencing to study Alzheimer disease',
      authors: 'Chen et al.',
      year: 2020,
      journal: 'Cell',
      relevance: 0.82,
    },
    {
      id: 'lit-2',
      title: 'Deciphering tumor ecosystems at super-resolution from spatial transcriptomics',
      authors: 'Andersson et al.',
      year: 2021,
      journal: 'Nature Communications',
      relevance: 0.90,
    },
    {
      id: 'lit-3',
      title: 'Squidpy: a scalable framework for spatial omics analysis',
      authors: 'Palla et al.',
      year: 2022,
      journal: 'Nature Methods',
      relevance: 0.95,
    },
    {
      id: 'lit-4',
      title: 'Cancer-associated fibroblasts shape the tumor immune microenvironment',
      authors: 'Sahai et al.',
      year: 2020,
      journal: 'Nature Reviews Cancer',
      relevance: 0.88,
      doi: '10.1038/s41568-019-0235-9',
    },
  ],
  'rt-4': [
    {
      id: 'lit-1',
      title: 'Integrated analysis of multimodal single-cell data',
      authors: 'Hao et al. (Seurat v4)',
      year: 2021,
      journal: 'Cell',
      relevance: 0.94,
    },
    {
      id: 'lit-2',
      title: 'CD47 is a target for immune evasion in cancer',
      authors: 'Jaiswal et al.',
      year: 2014,
      journal: 'PNAS',
      relevance: 0.92,
    },
    {
      id: 'lit-3',
      title: 'B7-H3 as a promising target for CAR-T cell therapy',
      authors: 'Majzner & Mackall',
      year: 2019,
      journal: 'Cancer Cell',
      relevance: 0.85,
    },
    {
      id: 'lit-4',
      title: 'CD24-SIGLEC10 protects cancer cells from macrophage-mediated phagocytosis',
      authors: 'Barkal et al.',
      year: 2019,
      journal: 'Nature',
      relevance: 0.88,
    },
  ],
  'rt-5': [
    {
      id: 'lit-1',
      title: 'A biological perspective on deep learning: backpropagation and cortical plasticity',
      authors: 'Lillicrap et al.',
      year: 2020,
      journal: 'Nature Neuroscience',
      relevance: 0.95,
    },
    {
      id: 'lit-2',
      title: 'Hebbian learning and predictive coding: how the brain learns to predict',
      authors: 'Salvatori et al.',
      year: 2022,
      journal: 'Neural Computation',
      relevance: 0.87,
    },
    {
      id: 'lit-3',
      title: 'Homeostatic plasticity in the developing nervous system',
      authors: 'Turrigiano',
      year: 2017,
      journal: 'Nature Reviews Neuroscience',
      relevance: 0.91,
    },
  ],
};

export const analysisResults: Record<string, AnalysisResult[]> = {
  'rt-1': [
    {
      id: 'ana-1',
      title: 'Cell type annotation',
      method: 'SingleR + marker-based manual curation',
      parameters: { reference: 'HumanPrimaryCellAtlas', n_markers: '98' },
      plotType: 'UMAP',
      findings: [
        '12 cell types identified across all samples',
        'CD8+ T cells: 34.2% (most abundant)',
        'Macrophages: 18.7%',
        'Melanoma cells: 15.3%',
        'CD4+ T cells: 12.1%',
        'NK cells: 8.4%',
        'B cells: 5.2%',
        'Fibroblasts: 4.1%',
      ],
    },
    {
      id: 'ana-2',
      title: 'Differential expression: Responder vs Non-responder',
      method: 'Wilcoxon rank-sum (Scanpy default)',
      parameters: { min_pct: '0.25', logfc_threshold: '0.25', pval_cutoff: '0.05' },
      plotType: 'Volcano',
      findings: [
        '1,247 DEGs identified in CD8+ T cells',
        'Up in non-responders: PDCD1, HAVCR2, LAG3, TOX',
        'Down in non-responders: GZMB, PRF1, IL2, IFNG',
        'Exhaustion signature enriched in non-responders (NES = 2.34, p < 0.001)',
      ],
    },
    {
      id: 'ana-3',
      title: 'Pathway enrichment analysis',
      method: 'GSEA (fgsea) + GO BP',
      parameters: { n_perm: '10000', min_size: '15', max_size: '500' },
      plotType: 'Bar chart',
      findings: [
        'Top enriched in non-responders: T cell exhaustion, PD-L1 expression, IFN-gamma response',
        'Top enriched in responders: Cytotoxicity, IL-2 signaling, T cell proliferation',
        'Macrophage polarization pathway significantly altered (NES = -1.89)',
      ],
    },
  ],
  'rt-2': [
    {
      id: 'ana-1',
      title: 'DEG: Responder vs Non-responder',
      method: 'DESeq2 (Wald test)',
      parameters: { design: '~ response_status', alpha: '0.05' },
      plotType: 'MA-plot',
      findings: [
        '2,104 DEGs identified',
        'IFN-gamma response genes significantly up in responders',
        'EMT signature up in non-responders',
      ],
    },
    {
      id: 'ana-2',
      title: 'Pathway enrichment (Hallmark)',
      method: 'GSEA (fgsea) + MSigDB Hallmark',
      parameters: { n_perm: '10000', gene_set: 'Hallmark_2020' },
      plotType: 'Bar chart',
      findings: [
        'HALLMARK_INTERFERON_GAMMA_RESPONSE: NES=2.10, FDR=0.003 (responders)',
        'HALLMARK_INFLAMMATORY_RESPONSE: NES=1.87, FDR=0.008',
        'HALLMARK_EPITHELIAL_MESENCHYMAL_TRANSITION: NES=-1.92, FDR=0.005 (non-responders)',
      ],
    },
    {
      id: 'ana-3',
      title: 'Batch effect assessment',
      method: 'PCA + silhouette analysis',
      parameters: { n_pcs: '20', metric: 'silhouette' },
      plotType: 'PCA scatter',
      findings: [
        'Top 3 PCs correlate with batch (R² = 0.41, 0.23, 0.18)',
        'Silhouette score by batch: 0.38 (should be < 0.1)',
        'Batch confound with treatment: 2 of 3 batches contain only responders',
      ],
    },
  ],
  'rt-3': [
    {
      id: 'ana-1',
      title: 'Neighborhood analysis',
      method: 'Squidpy nhood_enrichment',
      parameters: { n_perms: '1000', cluster_key: 'cell_type' },
      plotType: 'Heatmap',
      findings: [
        'CAF-M2 macrophage neighborhood significantly enriched at margin',
        'Immune exclusion score correlates with distance to stroma boundary',
        'Spatial colocalization of exhausted T cells and CAFs (p < 0.001)',
      ],
    },
    {
      id: 'ana-2',
      title: 'Cell-cell communication analysis',
      method: 'CellChat (spatial mode)',
      parameters: { n_perms: '1000', spatial_weight: '0.3' },
      plotType: 'Chord diagram',
      findings: [
        'CSF1 → CSF1R: CAF → M2 macrophage recruitment (p < 0.001)',
        'CXCL12 → CXCR4: CAF → T cell trapping at margin (p < 0.001)',
        'TGFβ1 → TGFBR2: M2 macrophage → CAF activation feedback loop',
        'PD-L1 → PD-1: Macrophage → T cell functional inhibition',
      ],
    },
    {
      id: 'ana-3',
      title: 'Spatially variable genes',
      method: 'Squidpy spatial_autocorr (Moran\'s I)',
      parameters: { mode: 'moran', n_perms: '1000' },
      plotType: 'Spatial scatter',
      findings: [
        'COL1A1, COL3A1: Enriched at stroma boundary (I = 0.72, 0.68)',
        'CXCL12, CCL18: Enriched in immune exclusion niche (I = 0.62, 0.58)',
        'IFNG, GZMB: Sparse at margin, enriched in tumor core (I = -0.31, -0.28)',
      ],
    },
  ],
  'rt-4': [
    {
      id: 'ana-1',
      title: 'WNN integration and clustering',
      method: 'Weighted Nearest Neighbors (Seurat v5)',
      parameters: { n_pcs: '30', n_adt: '15', k: '20' },
      plotType: 'UMAP (RNA + Protein)',
      findings: [
        '14 integrated clusters identified',
        'RNA-only clusters: 12 (misses protein-only states)',
        'WNN identifies 2 additional protein-defined clusters',
        'CD47-high cluster: Only visible in protein space',
      ],
    },
    {
      id: 'ana-2',
      title: 'RNA-protein concordance analysis',
      method: 'Spearman correlation per gene-ADT pair',
      parameters: { min_cells: '10', corr_threshold: '0.3' },
      plotType: 'Scatter (RNA vs Protein)',
      findings: [
        'Overall concordance: Pearson r = 0.87',
        '3 discordant markers: CD47, CD276, SIGLEC10 (protein-only upregulation)',
        'CD47: Protein 2.8x higher in NR, RNA not significant',
        'Post-transcriptional regulation suspected for all 3',
      ],
    },
  ],
  'rt-5': [
    {
      id: 'ana-1',
      title: 'Plasticity gene program identification',
      method: 'NMF on activity-regulated genes',
      parameters: { n_programs: '5', min_genes: '20' },
      plotType: 'UMAP (programs)',
      findings: [
        '5 plasticity programs: Hebbian, homeostatic, STDP, neuromodulatory, structural',
        '342 genes across all programs',
        'Hebbian: CAMK2A, CREB1, EGR1, ARC, FOS',
        'Homeostatic: TNFα, ARC, GRIA2',
      ],
    },
    {
      id: 'ana-2',
      title: 'Trajectory alignment with ANN training',
      method: 'Dynamic Time Warping (DTW)',
      parameters: { distance: 'euclidean', window: '10' },
      plotType: 'Alignment plot',
      findings: [
        'Homeostatic scaling ↔ LR decay: alignment = 0.83 (strong)',
        'Hebbian ↔ backprop: alignment = 0.71 (moderate)',
        'STDP ↔ attention: alignment = 0.45 (weak)',
      ],
    },
  ],
};

export const predictionResults: Record<string, PredictionResult[]> = {
  'rt-1': [
    {
      id: 'pred-1',
      category: 'Cell State Prediction',
      prediction: 'High exhausted CD8 T-cell signature in non-responders',
      confidence: 0.89,
      evidence: [
        'PDCD1, HAVCR2, LAG3 upregulated (log2FC > 2.5)',
        'Exhaustion score: 0.84 vs 0.31 in responders',
        'Similar profile in Talk2Data cohort GSE123813',
      ],
      caveats: [
        'Limited to 4 patients (small cohort)',
        'Single timepoint (no longitudinal data)',
        'Exhaustion markers alone may not predict all resistance mechanisms',
      ],
    },
    {
      id: 'pred-2',
      category: 'Phenotype Prediction',
      prediction: 'Immune-resistant phenotype (possible cold tumor conversion)',
      confidence: 0.72,
      evidence: [
        'M2 macrophage infiltration: 28% vs 12%',
        'Decreased cytotoxic T cell function',
        'IFN response in tumor cells suggesting chronic stimulation',
      ],
      caveats: [
        'Cross-validation needed on independent cohort',
        'Spatial data would strengthen prediction',
        'Other resistance mechanisms (e.g., antigen loss) not assessed',
      ],
    },
    {
      id: 'pred-3',
      category: 'Similar Cohort',
      prediction: 'Closest match: Anti-PD-1 melanoma non-responders (GSE145286)',
      confidence: 0.78,
      evidence: [
        'Jaccard similarity of DEGs: 0.67',
        'Shared cell composition patterns',
        'Same exhaustion marker profile',
      ],
      caveats: [
        'Different sequencing platform (SMART-seq2 vs 10x)',
        'Patient demographics may differ',
      ],
    },
  ],
  'rt-2': [
    {
      id: 'pred-1',
      category: 'Treatment Response',
      prediction: 'IFN-gamma signature predicts response (AUC = 0.81)',
      confidence: 0.81,
      evidence: ['GSEA NES = 2.1', 'Leading edge genes: IFNG, CXCL9, CXCL10, IDO1'],
      caveats: ['Needs validation in larger cohort', 'Batch effects not fully corrected'],
    },
    {
      id: 'pred-2',
      category: 'Data Quality',
      prediction: 'Current DEG results are partially confounded by batch effects',
      confidence: 0.76,
      evidence: [
        'Top 3 PCs correlate with batch (R² = 0.41)',
        'Silhouette score by batch: 0.38',
        '2 of 3 batches contain only responders',
      ],
      caveats: [
        'Missing batch IDs for 3 samples',
        'Batch-treatment confound may be partial (not complete)',
      ],
    },
  ],
  'rt-3': [
    {
      id: 'pred-1',
      category: 'Phenotype Prediction',
      prediction: 'Immune-excluded phenotype at invasive margin',
      confidence: 0.75,
      evidence: [
        'CAF + M2 macrophage colocalization at margin (Moran\'s I = 0.62)',
        'CXCL12 gradient traps T cells at margin',
        'PD-L1 expression on margin macrophages inhibits trapped T cells',
      ],
      caveats: [
        'Limited to 2 tissue sections',
        'Visium resolution (~55μm) may miss single-cell interactions',
        'Needs validation with single-cell spatial (MERFISH/Xenium)',
      ],
    },
    {
      id: 'pred-2',
      category: 'Therapeutic Prediction',
      prediction: 'Dual CAF + macrophage targeting may enable T cell infiltration',
      confidence: 0.68,
      evidence: [
        'CSF1R inhibitor (pexidartinib) depletes M2 macrophages in preclinical models',
        'FGFR inhibitor reduces CAF activation and ECM deposition',
        'NCT04571980 testing this combination',
      ],
      caveats: [
        'CAF depletion may cause toxicity (normal tissue fibroblasts affected)',
        'Tumor may adapt by recruiting alternative immunosuppressive cells',
      ],
    },
    {
      id: 'pred-3',
      category: 'Similar Cohort',
      prediction: 'Closest match: NSCLC immune-excluded tumors (GSE176021)',
      confidence: 0.61,
      evidence: [
        'Similar CAF-M2 spatial pattern at tumor margin',
        'Shared CXCL12 signaling axis',
      ],
      caveats: [
        'Different cancer type (NSCLC vs melanoma)',
        'Different stromal composition',
      ],
    },
  ],
  'rt-4': [
    {
      id: 'pred-1',
      category: 'Biomarker Discovery',
      prediction: 'CD47 is the top protein-only immune evasion marker',
      confidence: 0.79,
      evidence: [
        '2.8x protein overexpression in NR (p < 1e-12)',
        'No RNA-level change detected',
        'Anti-CD47 antibodies (magrolimab) in Phase III trials',
      ],
      caveats: [
        'CITE-seq antibody panel may not cover all immune checkpoints',
        'CD47 expression on RBCs causes on-target toxicity',
      ],
    },
    {
      id: 'pred-2',
      category: 'Therapeutic Prediction',
      prediction: 'Anti-CD47 + anti-PD-1 combination will show synergy in NR patients',
      confidence: 0.65,
      evidence: [
        'CD47 blocks phagocytosis, PD-1 blocks T cell function — complementary mechanisms',
        'Preclinical synergy demonstrated in mouse models',
      ],
      caveats: [
        'Combination toxicity (anemia + irAEs) needs careful monitoring',
        'Not yet tested in melanoma specifically',
      ],
    },
  ],
  'rt-5': [
    {
      id: 'pred-1',
      category: 'Cross-domain Insight',
      prediction: 'Homeostatic scaling has the strongest analogy to ANN learning rate scheduling',
      confidence: 0.54,
      evidence: [
        'Alignment score 0.83 between homeostatic gene program and LR decay',
        'Both maintain system stability during learning',
        'TNFα-mediated scaling mirrors cosine annealing',
      ],
      caveats: [
        'Analogies are conceptual, not mechanistic',
        'Biological plasticity involves many more molecular players',
        'DTW alignment may capture superficial similarity',
      ],
    },
  ],
};

export const projects: Project[] = [
  {
    id: 'proj-1',
    name: 'Melanoma Anti-PD-1 Resistance',
    description: 'Single-cell analysis of melanoma patients treated with anti-PD-1 therapy',
    members: 5,
    files: 42,
    notebooks: 8,
    lastUpdated: '2 hours ago',
    assayType: 'scRNA-seq',
  },
  {
    id: 'proj-2',
    name: 'Bulk RNA-seq Biomarker Discovery',
    description: 'Differential expression and pathway analysis for treatment response prediction',
    members: 3,
    files: 28,
    notebooks: 4,
    lastUpdated: '1 day ago',
    assayType: 'Bulk RNA-seq',
  },
  {
    id: 'proj-3',
    name: 'Tumor Margin Spatialomics',
    description: '10x Visium spatial transcriptomics of tumor invasive margin',
    members: 4,
    files: 56,
    notebooks: 6,
    lastUpdated: '3 days ago',
    assayType: 'Spatial transcriptomics',
  },
  {
    id: 'proj-4',
    name: 'Immune Cell Atlas',
    description: 'Reference atlas of immune cell states across tissues',
    members: 8,
    files: 120,
    notebooks: 15,
    lastUpdated: '1 week ago',
    assayType: 'scRNA-seq',
  },
  {
    id: 'proj-5',
    name: 'CRISPR Screen Analysis',
    description: 'Perturbation screening for novel immune checkpoints',
    members: 3,
    files: 35,
    notebooks: 5,
    lastUpdated: '2 weeks ago',
    assayType: 'scRNA-seq',
  },
];

export const catalogItems: CatalogItem[] = [
  { id: 'cat-1', name: 'melanoma_scRNAseq.h5ad', type: 'AnnData', size: '2.4 GB', labels: ['scRNA-seq', 'melanoma', '10x Genomics', 'primary'], source: 'Home', created: '2026-04-15' },
  { id: 'cat-2', name: 'melanoma_bulk_counts.csv', type: 'Count matrix', size: '156 MB', labels: ['Bulk RNA-seq', 'melanoma', 'counts'], source: 'Core', created: '2026-04-10' },
  { id: 'cat-3', name: 'tumor_margin_visium.h5ad', type: 'Spatial AnnData', size: '4.1 GB', labels: ['Spatial', 'Visium', 'melanoma', 'FFPE'], source: 'Home', created: '2026-04-20' },
  { id: 'cat-4', name: 'sample_metadata.xlsx', type: 'Metadata', size: '45 KB', labels: ['metadata', 'clinical'], source: 'Core', created: '2026-04-12' },
  { id: 'cat-5', name: 'deg_results_responder_vs_non.csv', type: 'DEG results', size: '12 MB', labels: ['DEG', 'results', 'melanoma'], source: 'Home', created: '2026-05-01' },
  { id: 'cat-6', name: 'immune_reference_atlas.h5ad', type: 'AnnData', size: '8.7 GB', labels: ['scRNA-seq', 'reference', 'immune', 'atlas'], source: 'Cloud storage', created: '2026-03-01' },
];

export const fileItems: FileItem[] = [
  { id: 'f-1', name: 'notebooks', type: 'folder', modified: '2026-05-08', source: 'Home' },
  { id: 'f-2', name: 'data', type: 'folder', modified: '2026-05-07', source: 'Home' },
  { id: 'f-3', name: 'figures', type: 'folder', modified: '2026-05-06', source: 'Home' },
  { id: 'f-4', name: 'melanoma_analysis.ipynb', type: 'file', size: '4.2 MB', modified: '2026-05-08', source: 'Home' },
  { id: 'f-5', name: 'deg_analysis.ipynb', type: 'file', size: '2.1 MB', modified: '2026-05-07', source: 'Home' },
  { id: 'f-6', name: 'melanoma_scRNAseq.h5ad', type: 'file', size: '2.4 GB', modified: '2026-04-15', source: 'Home' },
  { id: 'f-7', name: 'README.md', type: 'file', size: '12 KB', modified: '2026-04-01', source: 'Core' },
  { id: 'f-8', name: 'requirements.txt', type: 'file', size: '2 KB', modified: '2026-04-01', source: 'Core' },
];

export const nextSteps: Record<string, { id: string; category: string; action: string; tool: string; priority: string }[]> = {
  'rt-1': [
    { id: 'ns-1', category: 'Analysis', action: 'Run batch correction on scRNA-seq data (Harmony/scVI)', tool: 'BBrowserX Pro', priority: 'high' },
    { id: 'ns-2', category: 'Analysis', action: 'Perform cell-cell communication analysis', tool: 'CellChat via BioStudio', priority: 'medium' },
    { id: 'ns-3', category: 'Analysis', action: 'Run trajectory/pseudotime analysis on CD8+ T cells', tool: 'BioStudio notebook', priority: 'medium' },
    { id: 'ns-4', category: 'Validation', action: 'Validate exhaustion markers by flow cytometry', tool: 'Experiment', priority: 'high' },
    { id: 'ns-5', category: 'Prediction', action: 'Build treatment response classifier', tool: 'BioStudio ML notebook', priority: 'medium' },
    { id: 'ns-6', category: 'Literature', action: 'Search Talk2Data for cohorts with similar profiles', tool: 'Talk2Data', priority: 'low' },
  ],
  'rt-2': [
    { id: 'ns-1', category: 'Analysis', action: 'Run batch correction (ComBat-seq) on bulk RNA-seq data', tool: 'BioStudio notebook', priority: 'high' },
    { id: 'ns-2', category: 'Analysis', action: 'Impute missing batch IDs from sequencing metadata', tool: 'BioStudio notebook', priority: 'high' },
    { id: 'ns-3', category: 'Analysis', action: 'Re-run DEG with batch as covariate in DESeq2 design', tool: 'BioStudio notebook', priority: 'high' },
    { id: 'ns-4', category: 'Validation', action: 'Validate IFN-gamma signature in independent Talk2Data cohort', tool: 'Talk2Data', priority: 'medium' },
    { id: 'ns-5', category: 'Prediction', action: 'Build response prediction model with cross-validation', tool: 'BioStudio ML notebook', priority: 'medium' },
  ],
  'rt-3': [
    { id: 'ns-1', category: 'Analysis', action: 'Run CellChat analysis on spatial neighborhood', tool: 'CellChat via BioStudio', priority: 'high' },
    { id: 'ns-2', category: 'Analysis', action: 'Validate findings with single-cell spatial (MERFISH/Xenium)', tool: 'Experiment', priority: 'high' },
    { id: 'ns-3', category: 'Analysis', action: 'Cross-reference CAF-M2 neighborhood with scRNA-seq findings', tool: 'BioStudio notebook', priority: 'medium' },
    { id: 'ns-4', category: 'Prediction', action: 'Simulate CAF + macrophage dual targeting outcome', tool: 'BioStudio ML notebook', priority: 'medium' },
    { id: 'ns-5', category: 'Literature', action: 'Search for CAF-targeting clinical trials (NCT04571980)', tool: 'Talk2Data', priority: 'low' },
  ],
  'rt-4': [
    { id: 'ns-1', category: 'Validation', action: 'Validate CD47 protein expression by flow cytometry', tool: 'Experiment', priority: 'high' },
    { id: 'ns-2', category: 'Analysis', action: 'Investigate post-transcriptional regulation of CD47 (miR-133a)', tool: 'BioStudio notebook', priority: 'medium' },
    { id: 'ns-3', category: 'Prediction', action: 'Simulate anti-CD47 + anti-PD-1 combination response', tool: 'BioStudio ML notebook', priority: 'medium' },
    { id: 'ns-4', category: 'Literature', action: 'Search Talk2Data for magrolimab trial data', tool: 'Talk2Data', priority: 'low' },
  ],
  'rt-5': [
    { id: 'ns-1', category: 'Analysis', action: 'Implement biologically-inspired training rule in PyTorch', tool: 'BioStudio notebook', priority: 'medium' },
    { id: 'ns-2', category: 'Validation', action: 'Test homeostatic regularization on ImageNet benchmark', tool: 'BioStudio ML notebook', priority: 'medium' },
    { id: 'ns-3', category: 'Analysis', action: 'Analyze STDP temporal precision vs attention weight updates', tool: 'BioStudio notebook', priority: 'low' },
  ],
};

export const evidenceItems: Record<string, EvidenceItem[]> = {
  'rt-1': [
    { id: 'ev-1', category: 'cell', name: 'CD8+ T cells (Cluster 7)', description: 'Exhausted phenotype, PDCD1+/HAVCR2+/LAG3+', source: 'Cell annotation (SingleR)', value: '42% in NR vs 18% in R', confidence: 0.89 },
    { id: 'ev-2', category: 'cell', name: 'Macrophages (Cluster 4)', description: 'M2-like polarization, CCL2+/CCL3+/MRC1+', source: 'Marker-based annotation', value: '28% in NR vs 12% in R', confidence: 0.84 },
    { id: 'ev-3', category: 'cell', name: 'Melanoma cells (Cluster 2)', description: 'IFN response signature, IFIT1+/IFIT3+', source: 'Tumor marker scoring', value: '14% composition', confidence: 0.78 },
    { id: 'ev-4', category: 'gene', name: 'PDCD1 (PD-1)', description: 'Exhaustion marker, log2FC=3.42, p-adj<1e-50', source: 'DEG analysis (Wilcoxon)', value: 'Up in NR', confidence: 0.95 },
    { id: 'ev-5', category: 'gene', name: 'HAVCR2 (TIM-3)', description: 'Exhaustion marker, log2FC=2.89, p-adj<1e-45', source: 'DEG analysis (Wilcoxon)', value: 'Up in NR', confidence: 0.94 },
    { id: 'ev-6', category: 'gene', name: 'LAG3', description: 'Exhaustion marker, log2FC=2.76, p-adj<1e-40', source: 'DEG analysis (Wilcoxon)', value: 'Up in NR', confidence: 0.93 },
    { id: 'ev-7', category: 'pathway', name: 'T cell exhaustion', description: 'GSEA NES=2.34, FDR q-val=0.0012', source: 'fgsea (GO BP)', value: 'Enriched in NR', confidence: 0.91 },
    { id: 'ev-8', category: 'pathway', name: 'PD-L1 expression', description: 'GSEA NES=2.13, FDR q-val=0.0034', source: 'fgsea (GO BP)', value: 'Enriched in NR', confidence: 0.88 },
    { id: 'ev-9', category: 'pathway', name: 'IFN-gamma response', description: 'GSEA NES=1.99, FDR q-val=0.0056', source: 'fgsea (GO BP)', value: 'Enriched in NR', confidence: 0.86 },
    { id: 'ev-10', category: 'cohort', name: 'GSE123813', description: 'Anti-PD-1 melanoma non-responders, 6 patients', source: 'Talk2Data', value: 'Jaccard similarity=0.62', confidence: 0.78 },
    { id: 'ev-11', category: 'cohort', name: 'GSE145286', description: 'Anti-PD-1 melanoma non-responders, 10x Genomics', source: 'Talk2Data', value: 'Jaccard similarity=0.67', confidence: 0.81 },
    { id: 'ev-12', category: 'output', name: 'UMAP plot', description: 'Colored by response status and marker genes', source: 'Notebook cell 6', value: '12 clusters', confidence: 0.85 },
    { id: 'ev-13', category: 'output', name: 'Composition bar chart', description: 'Cell type proportions by response group', source: 'Notebook cell 8', value: '7 cell types', confidence: 0.88 },
    { id: 'ev-14', category: 'output', name: 'Volcano plot', description: '1,247 DEGs in CD8+ T cells', source: 'Notebook cell 9', value: 'p-adj<0.05', confidence: 0.90 },
  ],
  'rt-2': [
    { id: 'ev-1', category: 'gene', name: 'IFNG', description: 'IFN-gamma signature core gene', source: 'DEG (DESeq2)', value: 'log2FC=2.1, p-adj<0.001', confidence: 0.82 },
    { id: 'ev-2', category: 'gene', name: 'CXCL9', description: 'IFN-gamma responsive chemokine', source: 'DEG (DESeq2)', value: 'log2FC=1.8, p-adj<0.001', confidence: 0.80 },
    { id: 'ev-3', category: 'pathway', name: 'IFN-gamma response', description: 'Hallmark enrichment NES=2.1', source: 'GSEA', value: 'Up in responders', confidence: 0.81 },
    { id: 'ev-4', category: 'pathway', name: 'EMT', description: 'Hallmark enrichment NES=-1.92', source: 'GSEA', value: 'Up in non-responders', confidence: 0.78 },
    { id: 'ev-5', category: 'cohort', name: 'GSE78220', description: 'Anti-PD-1 melanoma, bulk RNA-seq', source: 'Talk2Data', value: 'Jaccard similarity=0.54', confidence: 0.72 },
    { id: 'ev-6', category: 'output', name: 'MA-plot', description: '2,104 DEGs, Responder vs Non-responder', source: 'Notebook cell 3', value: 'FDR<0.05', confidence: 0.85 },
  ],
  'rt-3': [
    { id: 'ev-1', category: 'cell', name: 'CAFs (Spots at margin)', description: 'Stromal barrier, COL1A1+/COL3A1+/FN1+', source: 'Spatial annotation', value: '28% of margin spots', confidence: 0.86 },
    { id: 'ev-2', category: 'cell', name: 'M2 Macrophages (Margin niche)', description: 'CCL2+/CCL3+/MRC1+, immunosuppressive', source: 'Spatial annotation', value: '22% of margin spots', confidence: 0.83 },
    { id: 'ev-3', category: 'cell', name: 'Exhausted CD8+ T cells (Margin)', description: 'PDCD1+/LAG3+, trapped at margin', source: 'Spatial annotation', value: '16% of margin spots', confidence: 0.79 },
    { id: 'ev-4', category: 'gene', name: 'CXCL12', description: 'T cell trapping chemokine, Moran\'s I=0.62', source: 'Spatial autocorrelation', value: 'Enriched at margin', confidence: 0.87 },
    { id: 'ev-5', category: 'gene', name: 'CCL18', description: 'Immune exclusion niche, Moran\'s I=0.58', source: 'Spatial autocorrelation', value: 'Enriched at margin', confidence: 0.84 },
    { id: 'ev-6', category: 'pathway', name: 'CSF1-CSF1R signaling', description: 'CAF → M2 macrophage recruitment axis', source: 'CellChat analysis', value: 'p < 0.001', confidence: 0.88 },
    { id: 'ev-7', category: 'pathway', name: 'TGFβ signaling', description: 'M2 → CAF activation feedback loop', source: 'CellChat analysis', value: 'p < 0.001', confidence: 0.85 },
    { id: 'ev-8', category: 'cohort', name: 'GSE176021', description: 'NSCLC spatial transcriptomics, immune-excluded', source: 'Talk2Data', value: 'Similar margin pattern', confidence: 0.61 },
    { id: 'ev-9', category: 'output', name: 'Neighborhood heatmap', description: 'CAF-M2 colocalization at margin', source: 'Squidpy nhood', value: 'p < 0.001', confidence: 0.90 },
    { id: 'ev-10', category: 'output', name: 'Spatial scatter', description: 'CXCL12/CCL18 expression map', source: 'Notebook cell 4', value: 'Margin-enriched', confidence: 0.87 },
  ],
  'rt-4': [
    { id: 'ev-1', category: 'gene', name: 'CD47', description: 'Protein-only "don\'t eat me" signal, 2.8x in NR', source: 'CITE-seq (ADT)', value: 'p < 1e-12 (protein only)', confidence: 0.92 },
    { id: 'ev-2', category: 'gene', name: 'CD276 (B7-H3)', description: 'Protein-only immune checkpoint, 1.9x in NR', source: 'CITE-seq (ADT)', value: 'p < 1e-8 (protein only)', confidence: 0.85 },
    { id: 'ev-3', category: 'gene', name: 'SIGLEC10', description: 'Protein-only macrophage receptor, CD24 binder', source: 'CITE-seq (ADT)', value: '1.7x on NR macrophages', confidence: 0.80 },
    { id: 'ev-4', category: 'pathway', name: 'CD24-SIGLEC10 axis', description: 'Alternative "don\'t eat me" pathway', source: 'CellChat + ADT', value: 'Active in NR', confidence: 0.78 },
    { id: 'ev-5', category: 'cohort', name: 'GSE176077', description: 'CITE-seq melanoma cohort, 10x + TotalSeq', source: 'Talk2Data', value: 'CD47 concordant', confidence: 0.71 },
    { id: 'ev-6', category: 'output', name: 'RNA vs Protein scatter', description: '342 ADT-gene pairs, 3 discordant', source: 'Notebook cell 5', value: 'r = 0.87 overall', confidence: 0.88 },
  ],
  'rt-5': [
    { id: 'ev-1', category: 'gene', name: 'CAMK2A', description: 'Hebbian plasticity core gene, Ca2+/calmodulin-dependent kinase', source: 'NMF program 1', value: 'Activity-regulated', confidence: 0.82 },
    { id: 'ev-2', category: 'gene', name: 'EGR1 / FOS', description: 'Immediate early genes, activity-dependent transcription', source: 'NMF program 1', value: 'Hebbian markers', confidence: 0.79 },
    { id: 'ev-3', category: 'pathway', name: 'Homeostatic scaling', description: 'TNFα-mediated synaptic scaling, alignment=0.83 with LR decay', source: 'NMF program 2 + DTW', value: 'Strongest ANN analogy', confidence: 0.75 },
    { id: 'ev-4', category: 'pathway', name: 'Hebbian plasticity', description: 'Activity-dependent synaptic strengthening, alignment=0.71 with backprop', source: 'NMF program 1 + DTW', value: 'Moderate ANN analogy', confidence: 0.68 },
    { id: 'ev-5', category: 'output', name: 'DTW alignment plot', description: '3 plasticity programs vs ANN training trajectories', source: 'Notebook cell 6', value: '3 alignments computed', confidence: 0.72 },
  ],
};

export const notebookExplanations: Record<string, NotebookExplanation[]> = {
  'rt-1': [
    {
      cellId: 'cell-2',
      cellNumber: 2,
      type: 'code',
      explanation: 'Loads the melanoma scRNA-seq dataset using Scanpy. The dataset contains 12,847 cells across 33,694 genes from 4 patients. This is a standard 10x Genomics dataset.',
      issues: [],
      recommendations: ['Verify h5ad file path is correct in production environment'],
    },
    {
      cellId: 'cell-3',
      cellNumber: 3,
      type: 'code',
      explanation: 'Performs quality control filtering. Low-quality cells with <200 genes, mitochondrial content >15%, or >7500 genes are removed. This is a standard QC workflow.',
      issues: [],
      recommendations: ['Consider doublet detection before downstream analysis'],
    },
    {
      cellId: 'cell-4',
      cellNumber: 4,
      type: 'code',
      explanation: 'Normalizes counts to 10,000 per cell, applies log1p transformation, and selects 2,000 highly variable genes. This prepares data for dimensionality reduction.',
      issues: ['Normalization may not be ideal if batch effects exist across patients'],
      recommendations: ['Run batch correction (Harmony or scVI) across the 4 patients before clustering'],
    },
    {
      cellId: 'cell-5',
      cellNumber: 5,
      type: 'code',
      explanation: 'Runs PCA (40 components), computes neighbor graph, and applies UMAP + Leiden clustering (resolution=0.8). Identifies 12 cell clusters.',
      issues: ['Leiden resolution=0.8 may be too high, causing over-clustering', 'Batch correction was NOT applied before clustering'],
      recommendations: ['Re-run with batch-corrected embeddings', 'Try resolution=0.4-0.6 for broader populations'],
    },
    {
      cellId: 'cell-6',
      cellNumber: 6,
      type: 'code',
      explanation: 'Generates UMAP visualizations colored by response status, clusters, and marker genes (PDCD1, CD8A). Useful for initial data inspection.',
      issues: ['UMAP plot does not show batch effects - consider adding batch-color UMAP'],
      recommendations: ['Add patient-level UMAP to inspect batch effects visually'],
    },
    {
      cellId: 'cell-7',
      cellNumber: 7,
      type: 'code',
      explanation: 'Annotates cell types using known marker gene sets per cell type. Assigns each cell the highest-scoring cell type.',
      issues: ['Marker list is simplified; may miss rare subpopulations', 'Tumor cell scoring uses melanocyte markers which may miss de-differentiated states'],
      recommendations: ['Cross-check with SingleR or CellTypist for reference-based annotation', 'Include additional tumor heterogeneity markers'],
    },
    {
      cellId: 'cell-8',
      cellNumber: 8,
      type: 'code',
      explanation: 'Computes cell type composition percentages for responder vs non-responder groups. Key finding: CD8+ T cells and macrophages show large shifts.',
      issues: [],
      recommendations: ['Run statistical test (Chi-square or Dirichlet regression) for significance'],
    },
    {
      cellId: 'cell-9',
      cellNumber: 9,
      type: 'code',
      explanation: 'Performs differential expression on CD8+ T cells only, comparing non-responder vs responder using Wilcoxon rank-sum test. Finds 1,247 DEGs.',
      issues: ['Without batch correction, some DEGs may reflect patient-level variation rather than treatment response', 'No pseudobulk analysis to account for patient-level replication'],
      recommendations: ['Re-run DEG after batch correction', 'Consider pseudo-bulk approach (muscat/edgeR) for patient-level inference'],
    },
    {
      cellId: 'cell-10',
      cellNumber: 10,
      type: 'code',
      explanation: 'Runs Gene Set Enrichment Analysis (GSEA) on DEGs using GO Biological Process. Top enriched: T cell exhaustion, PD-L1, IFN-gamma.',
      issues: [],
      recommendations: ['Also run Reactome and Hallmark gene sets for broader pathway coverage'],
    },
  ],
  'rt-2': [
    {
      cellId: 'cell-2',
      cellNumber: 2,
      type: 'code',
      explanation: 'Loads bulk RNA-seq count matrix and sample metadata. 12 samples (6 responders, 6 non-responders), 58,412 genes. Standard DESeq2 input format.',
      issues: ['3 samples missing batch IDs in metadata', 'Sample size (n=12) is underpowered for robust DEG'],
      recommendations: ['Impute missing batch IDs from sequencing date', 'Consider pseudobulk if replicates are available'],
    },
    {
      cellId: 'cell-3',
      cellNumber: 3,
      type: 'code',
      explanation: 'Runs DESeq2 differential expression with simple design (~ response). Identifies 2,104 significant DEGs at FDR < 0.05 and |log2FC| > 1.',
      issues: ['Design formula does not include batch as covariate', 'Batch-treatment confound: 2 of 3 batches contain only responders'],
      recommendations: ['Add batch to design formula: ~ batch + response', 'Run ComBat-seq before DESeq2 if batch structure is complex'],
    },
    {
      cellId: 'cell-4',
      cellNumber: 4,
      type: 'code',
      explanation: 'GSEA using MSigDB Hallmark gene sets. IFN-gamma response is the top enriched pathway in responders (NES=2.10, FDR=0.003).',
      issues: ['GSEA results may be inflated by batch-confounded DEGs'],
      recommendations: ['Re-run GSEA after batch correction', 'Validate IFN-gamma signature in independent cohort'],
    },
  ],
  'rt-3': [
    {
      cellId: 'cell-2',
      cellNumber: 2,
      type: 'code',
      explanation: 'Loads 10x Visium spatial transcriptomics data. 4,218 spots across 2 tissue sections from melanoma tumor with invasive margin.',
      issues: [],
      recommendations: ['Consider adjusting for section-specific effects in downstream analysis'],
    },
    {
      cellId: 'cell-3',
      cellNumber: 3,
      type: 'code',
      explanation: 'Annotates spatial regions based on histology and gene markers. 4 regions: tumor core (34%), invasive margin (28%), stroma (22%), immune niche (16%).',
      issues: ['Region boundaries are manually defined; may miss transitional zones'],
      recommendations: ['Use automated spatial clustering (BayesSpace or SpaGCN) for objective boundaries'],
    },
    {
      cellId: 'cell-4',
      cellNumber: 4,
      type: 'code',
      explanation: 'Runs Squidpy neighborhood enrichment and spatial autocorrelation (Moran\'s I). Identifies CAF-M2 colocalization and spatially variable genes at the margin.',
      issues: ['Visium resolution (~55μm) may miss single-cell interactions', 'No cell-type deconvolution applied'],
      recommendations: ['Run cell2location or RCTD for spot deconvolution', 'Validate with MERFISH or Xenium for single-cell spatial resolution'],
    },
  ],
};

export const reportContent: Record<string, {
  title: string;
  objective: string;
  methods: string;
  results: string;
  conclusion: string;
}> = {
  'rt-1': {
    title: 'AI-Generated Research Report: Melanoma Treatment Resistance',
    objective: 'Identify cell populations and molecular signatures associated with anti-PD-1 resistance in melanoma using single-cell transcriptomics.',
    methods: 'Single-cell RNA-seq analysis was performed on 12,847 cells from 4 melanoma patients (2 responders, 2 non-responders). Data preprocessing, clustering, cell type annotation, differential expression, and pathway enrichment were conducted using Scanpy and custom BioTuring workflows.',
    results: 'Non-responder samples exhibited a 2.3-fold increase in exhausted CD8+ T cells (42% vs 18%) and M2 macrophages (28% vs 12%). Differential expression analysis identified 1,247 DEGs in CD8+ T cells, with key exhaustion markers PDCD1, HAVCR2, and LAG3 significantly upregulated. Pathway analysis confirmed enrichment of T cell exhaustion and PD-L1 expression pathways in non-responders.',
    conclusion: 'The results support the hypothesis that an immunosuppressive microenvironment driven by exhausted CD8+ T cells and M2 macrophages contributes to anti-PD-1 resistance in melanoma. The identified signatures may serve as biomarkers for patient stratification and therapeutic targeting.',
  },
  'rt-2': {
    title: 'AI-Generated Research Report: Bulk RNA-seq Biomarker Validation',
    objective: 'Validate DEG analysis results from bulk RNA-seq comparing responders and non-responders to anti-PD-1 therapy in melanoma.',
    methods: 'Bulk RNA-seq data from 12 melanoma patients (6 responders, 6 non-responders) was analyzed using DESeq2 and GSEA. Quality audit identified batch confounding with treatment groups.',
    results: 'The IFN-gamma response signature (NES=2.10, FDR=0.003) is likely a true biological signal, validated by Talk2Data cross-referencing. However, the current DEG analysis is partially confounded by batch effects — 3 samples lack batch IDs, and 2 of 3 batches contain only responders. Batch correction (ComBat-seq) and re-analysis with batch covariate are recommended before publication.',
    conclusion: 'The IFN-gamma response signature is a promising biomarker for anti-PD-1 treatment response prediction. However, the current analysis requires batch correction and independent validation to be publication-ready. A corrected pipeline with pseudobulk DEG is recommended.',
  },
  'rt-3': {
    title: 'AI-Generated Research Report: Spatial Immune Exclusion at Tumor Margin',
    objective: 'Identify spatial neighborhoods associated with immune exclusion at the invasive margin of melanoma tumors using spatial transcriptomics.',
    methods: '10x Visium spatial transcriptomics was performed on 2 tissue sections (4,218 spots) from melanoma tumors. Spatial region annotation, neighborhood enrichment analysis (Squidpy), and cell-cell communication analysis (CellChat) were conducted.',
    results: 'A distinct CAF + M2 macrophage neighborhood was identified at the invasive margin (Moran\'s I = 0.62). CellChat analysis revealed a CSF1-CSF1R signaling axis (CAF→M2), TGFβ feedback loop (M2→CAF), and CXCL12-mediated T cell trapping at the margin. Spatially variable genes COL1A1, COL3A1, CXCL12, and CCL18 mark the exclusion niche.',
    conclusion: 'The invasive margin contains an immunosuppressive niche organized by CAFs that recruit and polarize M2 macrophages via CSF1, creating both physical (ECM) and signaling (PD-L1, CXCL12) barriers to T cell infiltration. Dual targeting of CAFs and macrophages may disrupt this niche and enable immune infiltration.',
  },
  'rt-4': {
    title: 'AI-Generated Research Report: Multi-omics Immune Evasion Markers',
    objective: 'Integrate CITE-seq proteomics and scRNA-seq to identify protein-only immune evasion markers missed by RNA-level analysis.',
    methods: 'CITE-seq data (8,432 cells, 224 ADT antibodies + 33,694 genes) was integrated using Weighted Nearest Neighbors (WNN). RNA-protein concordance was assessed per gene-ADT pair using Spearman correlation.',
    results: 'Three protein-only immune evasion markers were identified: CD47 (2.8x in NR, p<1e-12), CD276/B7-H3 (1.9x, p<1e-8), and SIGLEC10 (1.7x on NR macrophages). These markers show no significant RNA-level change, likely due to post-transcriptional regulation. CD47 is the strongest candidate for therapeutic targeting.',
    conclusion: 'RNA-only analysis misses critical immune evasion mechanisms. CD47 is the top protein-only marker and a promising combination partner with anti-PD-1 therapy. CITE-seq or CyTOF should be considered for comprehensive immune checkpoint assessment in future studies.',
  },
  'rt-5': {
    title: 'AI-Generated Research Report: Neuroplasticity vs ANN Training Dynamics',
    objective: 'Compare synaptic plasticity gene expression patterns with artificial neural network training dynamics to identify cross-domain analogies.',
    methods: 'Mouse visual cortex scRNA-seq data (6,214 neurons) was analyzed for plasticity gene programs using NMF. ANN training trajectories were simulated and aligned with biological trajectories using Dynamic Time Warping (DTW).',
    results: 'Five plasticity programs were identified (Hebbian, homeostatic, STDP, neuromodulatory, structural). Homeostatic scaling showed the strongest analogy to ANN learning rate scheduling (alignment=0.83), while Hebbian plasticity partially mapped to backpropagation (0.71). STDP did not map well to current architectures (0.45).',
    conclusion: 'The strongest analogy between neuroplasticity and ANN training is homeostatic scaling ↔ learning rate scheduling. A biologically-inspired training rule combining homeostatic regularization, local Hebbian fine-tuning, and multi-timescale updates is proposed but requires empirical validation.',
  },
};

export const threadOverviews: Record<string, ThreadOverview> = {
  'rt-1': {
    objective: 'Identify cell populations and molecular signatures associated with anti-PD-1 resistance in melanoma using single-cell transcriptomics.',
    hypothesis: 'Exhausted CD8+ T cells and macrophage inflammatory signaling create an immunosuppressive microenvironment that drives anti-PD-1 resistance.',
    conclusion: 'Non-responder samples show significantly higher proportions of exhausted CD8+ T cells (42% vs 18%) and M2 macrophages (28% vs 12%). The exhaustion signature strongly correlates with treatment resistance.',
    novelty: 'This study links a specific exhausted CD8+ / M2 macrophage co-enrichment pattern to melanoma anti-PD-1 resistance with quantitative confidence scoring.',
    confidence: 0.72,
    caveat: 'Limited to 4 patients. Cross-validation needed on larger cohort.',
  },
  'rt-2': {
    objective: 'Validate DEG analysis from bulk RNA-seq comparing anti-PD-1 responders vs non-responders and identify predictive biomarkers.',
    hypothesis: 'IFN-gamma response signature predicts treatment outcome in melanoma.',
    conclusion: 'The IFN-gamma signature is likely real but the current analysis is confounded by batch effects. Batch correction is required before publication.',
    novelty: 'Identifies a critical batch-treatment confound that would invalidate published results if uncorrected. Provides a corrected analysis pipeline.',
    confidence: 0.85,
    caveat: 'Missing batch IDs for 3 samples. Pseudobulk approach needed for patient-level inference.',
  },
  'rt-3': {
    objective: 'Identify spatial neighborhoods associated with immune exclusion at the invasive margin of melanoma tumors.',
    hypothesis: 'Tumor-stroma boundary contains immunosuppressive niches organized by CAFs and M2 macrophages.',
    conclusion: 'A CAF + M2 macrophage neighborhood at the invasive margin creates physical and signaling barriers to T cell infiltration, defining an immune-excluded phenotype.',
    novelty: 'Reveals the organizing role of CAFs in immune exclusion — previously attributed to macrophages alone. Identifies CSF1-CSF1R and CXCL12-CXCR4 as actionable signaling axes.',
    confidence: 0.68,
    caveat: 'Limited to 2 tissue sections. Visium resolution may miss single-cell interactions. Needs validation with MERFISH/Xenium.',
  },
  'rt-4': {
    objective: 'Integrate proteomics and scRNA-seq to identify protein-only immune evasion markers missed by RNA analysis.',
    hypothesis: 'Integrated proteotranscriptomic signatures reveal novel immune evasion mechanisms invisible to RNA-only analysis.',
    conclusion: 'Three protein-only immune evasion markers identified (CD47, CD276, SIGLEC10) with no RNA-level change. CD47 is the strongest therapeutic target.',
    novelty: 'Demonstrates that RNA-only analysis misses critical immune checkpoint targets. CD47 protein-only expression in non-responders is a novel finding specific to CITE-seq.',
    confidence: 0.61,
    caveat: 'CITE-seq antibody panel may not cover all immune checkpoints. Post-transcriptional regulation mechanisms need experimental validation.',
  },
  'rt-5': {
    objective: 'Compare synaptic plasticity gene expression patterns with ANN training dynamics to identify biologically-inspired improvements.',
    hypothesis: 'Synaptic plasticity gene expression patterns mirror gradient descent dynamics in artificial neural networks.',
    conclusion: 'Homeostatic scaling shows the strongest analogy to ANN learning rate scheduling (alignment=0.83). A biologically-inspired training rule is proposed but needs empirical validation.',
    novelty: 'First quantitative cross-domain analysis of plasticity gene programs vs ANN training trajectories. Proposes concrete biologically-inspired training rule.',
    confidence: 0.54,
    caveat: 'Analogies are conceptual, not mechanistic. DTW alignment may capture superficial similarity. Proposed training rule is unvalidated.',
  },
};

export const threadDataInfo: Record<string, ThreadDataInfo> = {
  'rt-1': {
    modality: 'Single-cell RNA-seq (10x Genomics)',
    cells: '12,847',
    genes: '33,694',
    samples: '4 patients',
    groups: '2 responders, 2 non-responders',
    platform: '10x Genomics Chromium v3',
    qualityBars: [
      { label: 'Sample IDs', value: 100 },
      { label: 'Treatment status', value: 100 },
      { label: 'Response labels', value: 100 },
      { label: 'Batch IDs', value: 50 },
      { label: 'Clinical metadata', value: 75 },
      { label: 'Cell type labels', value: 0 },
    ],
    files: [
      { name: 'melanoma_scRNAseq.h5ad', size: '2.4 GB' },
      { name: 'sample_metadata.xlsx', size: '45 KB' },
      { name: 'patient_clinical_data.csv', size: '12 KB' },
    ],
  },
  'rt-2': {
    modality: 'Bulk RNA-seq',
    samples: '12 patients',
    groups: '6 responders, 6 non-responders',
    platform: 'Illumina NovaSeq 6000',
    qualityBars: [
      { label: 'Sample IDs', value: 100 },
      { label: 'Treatment status', value: 100 },
      { label: 'Response labels', value: 100 },
      { label: 'Batch IDs', value: 25 },
      { label: 'Clinical metadata', value: 60 },
      { label: 'RNA integrity', value: 95 },
    ],
    files: [
      { name: 'melanoma_bulk_counts.csv', size: '156 MB' },
      { name: 'sample_metadata.xlsx', size: '45 KB' },
      { name: 'deg_results_responder_vs_non.csv', size: '12 MB' },
    ],
  },
  'rt-3': {
    modality: 'Spatial Transcriptomics (10x Visium)',
    samples: '2 tissue sections',
    groups: '1 responder, 1 non-responder',
    platform: '10x Genomics Visium (FFPE)',
    qualityBars: [
      { label: 'Section IDs', value: 100 },
      { label: 'Region annotations', value: 90 },
      { label: 'Spatial coordinates', value: 100 },
      { label: 'Image quality', value: 85 },
      { label: 'Clinical metadata', value: 50 },
      { label: 'Cell type labels', value: 40 },
    ],
    files: [
      { name: 'tumor_margin_visium.h5ad', size: '4.1 GB' },
      { name: 'spatial_coordinates.csv', size: '2.3 MB' },
      { name: 'region_annotations.json', size: '845 KB' },
    ],
  },
  'rt-4': {
    modality: 'CITE-seq (RNA + Protein)',
    cells: '8,432',
    genes: '33,694',
    samples: '4 patients',
    groups: '2 responders, 2 non-responders',
    platform: '10x Genomics + TotalSeq-A',
    qualityBars: [
      { label: 'Sample IDs', value: 100 },
      { label: 'Treatment status', value: 100 },
      { label: 'ADT panel coverage', value: 70 },
      { label: 'Batch IDs', value: 75 },
      { label: 'Clinical metadata', value: 65 },
      { label: 'Protein QC', value: 88 },
    ],
    files: [
      { name: 'citeseq_melanoma.h5ad', size: '3.8 GB' },
      { name: 'adt_counts.csv', size: '89 MB' },
      { name: 'antibody_panel.xlsx', size: '34 KB' },
    ],
  },
  'rt-5': {
    modality: 'Single-cell RNA-seq (neuronal)',
    cells: '6,214',
    genes: '28,491',
    samples: '3 mice (visual cortex)',
    groups: '3 cortical layers',
    platform: '10x Genomics Chromium v3',
    qualityBars: [
      { label: 'Sample IDs', value: 100 },
      { label: 'Layer annotations', value: 80 },
      { label: 'Cell type labels', value: 90 },
      { label: 'Activity markers', value: 60 },
      { label: 'Temporal data', value: 0 },
      { label: 'Electrophysiology', value: 0 },
    ],
    files: [
      { name: 'visual_cortex_neurons.h5ad', size: '1.9 GB' },
      { name: 'plasticity_gene_sets.json', size: '28 KB' },
      { name: 'ann_training_trajectories.pkl', size: '4.2 MB' },
    ],
  },
};
