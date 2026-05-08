'use client';

import { useState, useRef, useEffect } from 'react';
import { useTheme } from 'next-themes';

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, Cell,
} from 'recharts';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

import {
  RiSendPlane2Fill, RiAttachment2, RiSparklingLine, RiFileTextLine,
  RiUserLine, RiRobot2Line, RiLoader4Line, RiCheckboxCircleLine, RiTimeLine,
  RiErrorWarningLine, RiArrowUpSLine, RiArrowDownSLine, RiMicroscopeLine,
  RiExternalLinkLine,
  RiArrowRightLine, RiFlashlightLine, RiDatabase2Line,
  RiCrosshair2Line, RiLineChartLine, RiBarChartLine, RiBookOpenLine,
} from '@remixicon/react';

import {
  chatMessages,
  notebookExplanations,
} from '../data/mockData';

interface ChatAreaProps {
  selectedThreadId: string;
  onActionClick?: (a: string) => void;
  onOpenNotebook?: () => void;
}

function WorkflowSteps({ steps }: { steps?: { id: number; label: string; status: string }[] }) {
  const [expanded, setExpanded] = useState(true);
  if (!steps || steps.length === 0) return null;
  return (
    <div className="mt-3 bg-background/50 rounded-lg border border-border/60 overflow-hidden">
      <button onClick={() => setExpanded(!expanded)} className="w-full flex items-center justify-between px-3 py-2 text-xs text-muted-foreground/70 hover:text-muted-foreground">
        <span className="flex items-center gap-2"><RiSparklingLine className="w-3 h-3 text-amber-600 dark:text-amber-400" />Research workflow steps</span>
        {expanded ? <RiArrowUpSLine className="w-3 h-3" /> : <RiArrowDownSLine className="w-3 h-3" />}
      </button>
      {expanded && (
        <div className="px-3 pb-3 space-y-1.5">
          {steps.map((step) => (
            <div key={step.id} className="flex items-center gap-2 text-xs">
              {step.status === 'completed' ? <RiCheckboxCircleLine className="w-3.5 h-3.5 text-green-600 dark:text-green-400 shrink-0" /> :
               step.status === 'running' ? <RiLoader4Line className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 animate-spin shrink-0" /> :
               step.status === 'error' ? <RiErrorWarningLine className="w-3.5 h-3.5 text-destructive shrink-0" /> :
               <RiTimeLine className="w-3.5 h-3.5 text-muted-foreground/60 shrink-0" />}
              <span className={step.status === 'completed' ? 'text-muted-foreground' : step.status === 'running' ? 'text-amber-600 dark:text-amber-400' : 'text-muted-foreground/60'}>{step.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AIActionChips({ actions, onAction }: { actions: string[]; onAction?: (a: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {actions.map((action) => (
        <button
          key={action}
          onClick={() => onAction?.(action)}
          className="flex items-center gap-1 px-2 py-0.5 text-[12px] text-muted-foreground bg-background border border-border rounded-full hover:border-green-600/40 hover:text-green-600 dark:hover:text-green-400 transition-colors"
        >
          <RiSparklingLine className="w-4 h-4" />
          {action}
        </button>
      ))}
    </div>
  );
}

const compositionData = [
  { cellType: 'CD8+ T', responder: 18.4, nonResponder: 42.3 },
  { cellType: 'Macrophages', responder: 12.3, nonResponder: 28.1 },
  { cellType: 'Melanoma', responder: 16.1, nonResponder: 14.2 },
  { cellType: 'CD4+ T', responder: 12.1, nonResponder: 10.2 },
  { cellType: 'NK', responder: 8.9, nonResponder: 7.8 },
  { cellType: 'B cells', responder: 5.5, nonResponder: 4.8 },
  { cellType: 'Fibro', responder: 4.1, nonResponder: 3.1 },
];

const umapData = Array.from({ length: 400 }, (_, i) => {
  const cluster = Math.floor(Math.random() * 8);
  const responder = Math.random() > 0.5;
  return {
    x: (cluster % 4) * 3 + Math.random() * 2.5 - 1.25,
    y: Math.floor(cluster / 4) * 3 + Math.random() * 2.5 - 1.25,
    cluster,
    responder,
  };
});

const batchPcaData = Array.from({ length: 180 }, (_, i) => {
  const batch = `Batch ${(i % 3) + 1}`;
  const center = i % 3;
  return {
    x: center * 2.8 + Math.random() * 1.7 - 0.85,
    y: center % 2 === 0 ? Math.random() * 2 - 1 : Math.random() * 2 + 1.2,
    batch,
  };
});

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

const hallmarkData = [
  { pathway: 'IFN gamma', nes: 2.4, direction: 'R' },
  { pathway: 'T cell receptor', nes: 2.1, direction: 'R' },
  { pathway: 'Cytotoxicity', nes: 1.8, direction: 'R' },
  { pathway: 'Hypoxia', nes: -1.7, direction: 'NR' },
  { pathway: 'EMT', nes: -2.0, direction: 'NR' },
  { pathway: 'TGF beta', nes: -2.3, direction: 'NR' },
];

const bulkDegData = [
  { gene: 'CXCL9', log2fc: 2.61, negLogP: 42 },
  { gene: 'GZMB', log2fc: 2.34, negLogP: 38 },
  { gene: 'IFNG', log2fc: 1.92, negLogP: 31 },
  { gene: 'CD274', log2fc: 1.55, negLogP: 26 },
  { gene: 'COL1A1', log2fc: -1.76, negLogP: 29 },
  { gene: 'VEGFA', log2fc: -1.41, negLogP: 24 },
];

const spatialNhoodData = [
  { pair: 'CD8-Melanoma', enrichment: 3.2 },
  { pair: 'DC-CD8', enrichment: 2.7 },
  { pair: 'NK-Melanoma', enrichment: 2.1 },
  { pair: 'Fibro-Melanoma', enrichment: 1.8 },
  { pair: 'Treg-CD8', enrichment: 1.4 },
  { pair: 'M2-Melanoma', enrichment: 1.2 },
];

const spatialVarGenes = [
  { gene: 'CXCL12', moransI: 0.74, region: 'Margin CAF' },
  { gene: 'CSF1', moransI: 0.69, region: 'Stroma' },
  { gene: 'TGFB1', moransI: 0.63, region: 'M2 niche' },
  { gene: 'CCL5', moransI: 0.58, region: 'Immune edge' },
  { gene: 'GZMB', moransI: 0.51, region: 'T-cell core' },
  { gene: 'COL1A1', moransI: 0.47, region: 'Fibrotic band' },
];

export default function ChatArea({ selectedThreadId, onActionClick, onOpenNotebook }: ChatAreaProps) {
  const [inputValue, setInputValue] = useState('');
  const [localMessages, setLocalMessages] = useState<any[]>([]);
  const [expandedResults, setExpandedResults] = useState(true);
  const [showNotebookAnalyst, setShowNotebookAnalyst] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  const isDark = resolvedTheme === 'dark';

  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const tooltipStyle = {
    background: isDark ? '#1e1e1e' : '#ffffff',
    border: `1px solid ${isDark ? '#2d2d2d' : '#e5e5e5'}`,
    fontSize: 11,
    color: isDark ? '#a3a3a3' : '#737373',
  };

  const messages = chatMessages[selectedThreadId] || [];
  const explanations = notebookExplanations[selectedThreadId] || [];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, localMessages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg = { id: `local-${Date.now()}`, role: 'user', content: inputValue, timestamp: 'Just now' };
    setLocalMessages((prev) => [...prev, newMsg]);
    setInputValue('');
    setTimeout(() => {
      const aiReply = { id: `local-ai-${Date.now()}`, role: 'ai', content: 'I\'m analyzing your query against the current dataset and Talk2Data references. In the full product, this would execute real analysis pipelines.', timestamp: 'Just now' };
      setLocalMessages((prev) => [...prev, aiReply]);
    }, 1200);
  };

  const allMessages = [...messages, ...localMessages];

  const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('**') && line.includes(':') && !line.includes('Cluster')) {
        const [label, ...rest] = line.replace(/\*\*/g, '').split(':');
        return <div key={i} className="mt-2 mb-1"><span className="font-semibold text-green-600 dark:text-green-400">{label}:</span><span className="text-muted-foreground">{rest.join(':')}</span></div>;
      }
      if (line.startsWith('- ')) {
        return <div key={i} className="ml-3 text-muted-foreground text-sm leading-relaxed">&bull; {line.replace('- ', '')}</div>;
      }
      if (line.trim() === '') return <div key={i} className="h-1" />;
      return <div key={i} className="text-muted-foreground text-sm leading-relaxed">{line.replace(/\*\*/g, '').replace(/`/g, '')}</div>;
    });
  };

  const cellActions = [
    'Explain this cluster', 'Find similar cells in Talk2Data', 'What disease is this profile closest to?',
    'What markers define this population?', 'Compare against public HCA data', 'Open similar datasets',
    'Generate follow-up analysis', 'Write result paragraph for paper',
  ];

  return (
    <div className="flex-1 min-w-0 flex flex-col h-full bg-background">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-600 to-sky-600 dark:from-green-400 dark:to-sky-400 flex items-center justify-center">
            <RiSparklingLine className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">BioStudio AI</h2>
            <p className="text-xs text-muted-foreground">Scientist copilot over the BioTuring ecosystem</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {onOpenNotebook && (
            <button
              onClick={onOpenNotebook}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-md transition-colors text-slate-400 hover:bg-slate-800 hover:text-slate-300"
            >
              <RiBookOpenLine className="w-3.5 h-3.5" />
              Open in Notebook
            </button>
          )}
          {explanations.length > 0 && (
            <Button
              variant={showNotebookAnalyst ? 'secondary' : 'outline'}
              size="sm"
              onClick={() => setShowNotebookAnalyst(!showNotebookAnalyst)}
              className={cn(showNotebookAnalyst && 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400')}
            >
              <RiFlashlightLine className="w-3.5 h-3.5" />
              Notebook Analyst
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {allMessages.length === 0 && (
              <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600/20 to-sky-600/20 flex items-center justify-center border border-green-600/20">
                  <RiSparklingLine className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-muted-foreground">Start a research thread</h3>
                  <p className="text-sm text-muted-foreground mt-1 max-w-md">
                    Ask a biological question, upload data, or request analysis. BioStudio AI will search Talk2Data, run workflows, and provide structured insights.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-2 max-w-lg w-full">
                  {['Explain this cluster in detail', 'Find similar datasets in Talk2Data', 'Compare against public HCA data', 'Generate result paragraph for paper', 'What markers define this population?', 'Run pathway enrichment analysis'].map((prompt) => (
                     <button key={prompt} onClick={() => setInputValue(prompt)} className="text-left px-3 py-2 text-xs text-muted-foreground bg-background border border-border rounded-lg hover:border-ring hover:text-foreground transition-colors">
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {allMessages.map((msg, msgIndex) => (
              <div key={msg.id}>
                <div className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-accent' : 'bg-gradient-to-br from-green-600 to-sky-600 dark:from-green-400 dark:to-sky-400'}`}>
                    {msg.role === 'user' ? <RiUserLine className="w-3.5 h-3.5 text-muted-foreground" /> : <RiRobot2Line className="w-3.5 h-3.5 text-primary-foreground" />}
                  </div>
                  <div className={`flex-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                    <div className={`px-4 py-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-accent text-foreground rounded-tr-sm' : 'bg-background border border-border text-muted-foreground rounded-tl-sm'}`}>
                      {msg.role === 'ai' ? renderMessageContent(msg.content) : <p>{msg.content}</p>}
                    </div>
                    {msg.role === 'ai' && <WorkflowSteps steps={msg.analysisSteps} />}
                    <div className="mt-1 text-[10px] text-muted-foreground/60 px-2">{msg.timestamp}</div>
                  </div>
                </div>

                {selectedThreadId === 'rt-1' && msg.id === 'msg-3' && (
                  <div className="ml-10 mt-3 space-y-3">
                    <ResultBlockUMAP onActionClick={onActionClick} />
                    <ResultBlockComposition onActionClick={onActionClick} />
                    <ResultBlockDEG onActionClick={onActionClick} />
                  </div>
                )}

                {selectedThreadId === 'rt-1' && msg.id === 'msg-4' && (
                  <div className="ml-10 mt-3">
                    <ResultBlockWorkflow onActionClick={onActionClick} />
                  </div>
                )}

                {selectedThreadId === 'rt-2' && msg.id === 'msg-3' && (
                  <div className="ml-10 mt-3 space-y-3">
                    <ResultBlockBatchPCA onActionClick={onActionClick} />
                    <ResultBlockHallmark onActionClick={onActionClick} />
                    <ResultBlockBulkDEG onActionClick={onActionClick} />
                  </div>
                )}

                {selectedThreadId === 'rt-2' && msg.id === 'msg-4' && (
                  <div className="ml-10 mt-3">
                    <ResultBlockBulkWorkflow onActionClick={onActionClick} />
                  </div>
                )}

                {selectedThreadId === 'rt-3' && msg.id === 'msg-3' && (
                  <div className="ml-10 mt-3 space-y-3">
                    <ResultBlockNhood onActionClick={onActionClick} />
                    <ResultBlockSpatialGenes onActionClick={onActionClick} />
                    <ResultBlockCellChat onActionClick={onActionClick} />
                  </div>
                )}

                {selectedThreadId === 'rt-3' && msg.id === 'msg-5' && (
                  <div className="ml-10 mt-3">
                    <ResultBlockSpatialWorkflow onActionClick={onActionClick} />
                  </div>
                )}
              </div>
            ))}

            {allMessages.filter((m) => m.role === 'ai').length > 0 && (
              <AIActionChips actions={cellActions.slice(0, 5)} onAction={onActionClick} />
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="px-4 py-3 border-t border-border bg-background/30">
            <div className="flex items-center gap-2 px-3 py-2 bg-background border border-border rounded-lg">
              <RiAttachment2 className="w-4 h-4 text-muted-foreground/60 shrink-0" />
              <Input
                value={inputValue}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)}
                onKeyDown={(e: React.KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Ask a biological question or request analysis..."
                className="flex-1 border-0 bg-transparent shadow-none focus-visible:ring-0 focus-visible:border-0 text-sm text-muted-foreground placeholder:text-muted-foreground/60"
              />
              <button onClick={handleSend} disabled={!inputValue.trim()} className="p-1.5 bg-green-600 text-primary-foreground dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-600 disabled:bg-accent disabled:text-muted-foreground/60 rounded-lg transition-colors">
                <RiSendPlane2Fill className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center justify-between mt-2 px-1">
              <div className="flex items-center gap-1.5">
                <button className="flex items-center gap-1 text-[10px] text-muted-foreground/60 hover:text-muted-foreground transition-colors"><RiFileTextLine className="w-3 h-3" />Upload data</button>
                <button className="flex items-center gap-1 text-[10px] text-muted-foreground/60 hover:text-muted-foreground transition-colors"><RiLineChartLine className="w-3 h-3" />Add figure</button>
              </div>
              <span className="text-[10px] text-muted-foreground/60">Press Enter to send</span>
            </div>
          </div>
        </div>

        {showNotebookAnalyst && explanations.length > 0 && (
          <div className="w-80 border-l border-border bg-background overflow-y-auto">
            <div className="flex items-center justify-between px-3 py-2 border-b border-border">
              <h4 className="text-xs font-semibold text-muted-foreground flex items-center gap-1.5">
                <RiFlashlightLine className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                Notebook Analyst
              </h4>
              <button onClick={() => setShowNotebookAnalyst(false)} className="text-muted-foreground/70 hover:text-muted-foreground text-xs">&times;</button>
            </div>
            <div className="p-3 space-y-3">
              {explanations.map((exp) => (
                <div key={exp.cellId} className="p-2.5 bg-accent/40 rounded-lg border border-border">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-mono text-muted-foreground">[{exp.cellNumber}]</span>
                    <Badge variant="secondary" className={cn(exp.type === 'code' ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300' : 'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300')}>{exp.type}</Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground leading-relaxed mb-2">{exp.explanation}</p>
                  {exp.issues.length > 0 && (
                    <div className="mb-1.5">
                      <span className="text-[12px] font-medium text-destructive uppercase">Issues</span>
                      {exp.issues.map((issue, i) => (
                        <div key={i} className="flex items-start gap-1 text-[10px] text-destructive/80 mt-0.5">
                          <RiErrorWarningLine className="w-2.5 h-2.5 shrink-0 mt-0.5" />{issue}
                        </div>
                      ))}
                    </div>
                  )}
                  {exp.recommendations.length > 0 && (
                    <div>
                      <span className="text-[12px] font-medium text-amber-600 dark:text-amber-400 uppercase">Recommendations</span>
                      {exp.recommendations.map((rec, i) => (
                        <div key={i} className="flex items-start gap-1 text-[10px] text-amber-600/80 dark:text-amber-400/80 mt-0.5">
                          <RiArrowRightLine className="w-2.5 h-2.5 shrink-0 mt-0.5" />{rec}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function ResultBlockUMAP({ onActionClick }: { onActionClick?: (a: string) => void }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const tooltipStyle = { background: isDark ? '#1e1e1e' : '#ffffff', border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'), fontSize: 11, color: isDark ? '#a3a3a3' : '#737373' };

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiCrosshair2Line className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
          <span className="text-xs font-medium text-muted-foreground">UMAP: Cell Clusters by Response Status</span>
        </div>
        <Badge variant="secondary">12 clusters</Badge>
      </div>
      <div className="p-3">
        <ResponsiveContainer width="100%" height={220}>
          <ScatterChart margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
            <XAxis type="number" dataKey="x" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <YAxis type="number" dataKey="y" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <Tooltip contentStyle={tooltipStyle} />
            <Scatter data={umapData}>
              {umapData.map((entry, i) => (
                <Cell key={i} fill={entry.responder ? '#38bdf8' : '#fb7185'} fillOpacity={0.6} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full bg-sky-600" /><span className="text-[10px] text-muted-foreground">Responder</span></div>
          <div className="flex items-center gap-1"><div className="w-4 h-4 rounded-full bg-destructive" /><span className="text-[10px] text-muted-foreground">Non-responder</span></div>
        </div>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Explain this cluster', 'Find similar cells in Talk2Data', 'What markers define this population?', 'Compare against HCA data', 'Write result paragraph']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockComposition({ onActionClick }: { onActionClick?: (a: string) => void }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const tooltipStyle = { background: isDark ? '#1e1e1e' : '#ffffff', border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'), fontSize: 11, color: isDark ? '#a3a3a3' : '#737373' };

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiBarChartLine className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span className="text-xs font-medium text-muted-foreground">Cell Type Composition</span>
        </div>
        <Badge variant="secondary">7 cell types</Badge>
      </div>
      <div className="p-3">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={compositionData} margin={{ top: 5, right: 10, bottom: 20, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
            <XAxis dataKey="cellType" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <YAxis tick={{ fontSize: 9 }} stroke={chartAxis} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="responder" fill="#38bdf8" name="Responder" radius={[2, 2, 0, 0]} />
            <Bar dataKey="nonResponder" fill="#fb7185" name="Non-responder" radius={[2, 2, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['What disease is this profile closest to?', 'Open similar datasets', 'Generate follow-up analysis']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockDEG({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiDatabase2Line className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          <span className="text-xs font-medium text-muted-foreground">Top DEGs (CD8+ T cells, NR vs R)</span>
        </div>
        <Badge variant="secondary">1,247 DEGs</Badge>
      </div>
      <div className="overflow-x-auto p-3">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1 px-1 text-muted-foreground font-medium">Gene</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">log2FC</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">p-adj</th>
            </tr>
          </thead>
          <tbody>
            {degData.map((row) => (
              <tr key={row.gene} className="border-b border-border/50">
                <td className="py-1 px-1 font-mono text-muted-foreground">{row.gene}</td>
                <td className="py-1 px-1 text-right font-mono text-green-600 dark:text-green-400">+{row.log2fc.toFixed(2)}</td>
                <td className="py-1 px-1 text-right font-mono text-muted-foreground">1e-{row.negLogP}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Run pathway enrichment', 'Compare against known resistance markers', 'Open in BBrowserX Pro']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockWorkflow({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-background/50">
        <RiArrowRightLine className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
        <span className="text-xs font-medium text-muted-foreground">AI Workflow Recommendation</span>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between p-2 bg-accent/40 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <RiMicroscopeLine className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <div>
              <div className="text-xs text-muted-foreground font-medium">BBrowserX Pro</div>
              <div className="text-[10px] text-muted-foreground">DEG + pathway + cell annotation</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <RiExternalLinkLine className="w-3.5 h-3.5" />
            Open
          </Button>
        </div>
        <div className="flex items-center justify-between p-2 bg-accent/40 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <RiDatabase2Line className="w-4 h-4 text-green-600 dark:text-green-400" />
            <div>
              <div className="text-xs text-muted-foreground font-medium">Talk2Data</div>
              <div className="text-[10px] text-muted-foreground">Find similar cohorts and markers</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <RiExternalLinkLine className="w-3.5 h-3.5" />
            Open
          </Button>
        </div>
      </div>
    </div>
  );
}

function ResultBlockBatchPCA({ onActionClick }: { onActionClick?: (a: string) => void }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const tooltipStyle = { background: isDark ? '#1e1e1e' : '#ffffff', border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'), fontSize: 11, color: isDark ? '#a3a3a3' : '#737373' };

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiErrorWarningLine className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span className="text-xs font-medium text-muted-foreground">Batch Effect: PCA by Batch Assignment</span>
        </div>
        <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">Issue detected</Badge>
      </div>
      <div className="p-3">
        <ResponsiveContainer width="100%" height={200}>
          <ScatterChart margin={{ top: 5, right: 5, bottom: 5, left: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
            <XAxis type="number" dataKey="x" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <YAxis type="number" dataKey="y" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <Tooltip contentStyle={tooltipStyle} />
            <Scatter data={batchPcaData}>
              {batchPcaData.map((entry, i) => {
                const colors: Record<string, string> = { 'Batch 1': '#38bdf8', 'Batch 2': '#fb923c', 'Batch 3': '#a78bfa' };
                return <Cell key={i} fill={colors[entry.batch] || '#94a3b8'} fillOpacity={0.6} />;
              })}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-sky-400" /><span className="text-[10px] text-muted-foreground">Batch 1</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-orange-400" /><span className="text-[10px] text-muted-foreground">Batch 2</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-violet-400" /><span className="text-[10px] text-muted-foreground">Batch 3</span></div>
        </div>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Run ComBat-seq batch correction', 'Re-run DEG with batch covariate', 'Open corrected analysis']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockHallmark({ onActionClick }: { onActionClick?: (a: string) => void }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const tooltipStyle = { background: isDark ? '#1e1e1e' : '#ffffff', border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'), fontSize: 11, color: isDark ? '#a3a3a3' : '#737373' };

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiBarChartLine className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
          <span className="text-xs font-medium text-muted-foreground">Hallmark Pathway Enrichment (GSEA)</span>
        </div>
        <Badge variant="secondary">6 pathways</Badge>
      </div>
      <div className="p-3">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={hallmarkData} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 80 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
            <XAxis type="number" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <YAxis type="category" dataKey="pathway" tick={{ fontSize: 9 }} stroke={chartAxis} width={75} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="nes" radius={[0, 2, 2, 0]}>
              {hallmarkData.map((entry, i) => (
                <Cell key={i} fill={entry.direction === 'R' ? '#38bdf8' : '#fb7185'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-sky-400" /><span className="text-[10px] text-muted-foreground">Enriched in Responders</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-rose-400" /><span className="text-[10px] text-muted-foreground">Enriched in Non-responders</span></div>
        </div>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Validate IFN-γ signature in Talk2Data', 'Build response prediction model', 'Export GSEA results']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockBulkDEG({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiDatabase2Line className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          <span className="text-xs font-medium text-muted-foreground">Top DEGs (Bulk RNA-seq, R vs NR)</span>
        </div>
        <Badge variant="secondary">2,104 DEGs</Badge>
      </div>
      <div className="overflow-x-auto p-3">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1 px-1 text-muted-foreground font-medium">Gene</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">log2FC</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">p-adj</th>
            </tr>
          </thead>
          <tbody>
            {bulkDegData.map((row) => (
              <tr key={row.gene} className="border-b border-border/50">
                <td className="py-1 px-1 font-mono text-muted-foreground">{row.gene}</td>
                <td className={`py-1 px-1 text-right font-mono ${row.log2fc > 0 ? 'text-green-600 dark:text-green-400' : 'text-rose-600 dark:text-rose-400'}`}>{row.log2fc > 0 ? '+' : ''}{row.log2fc.toFixed(2)}</td>
                <td className="py-1 px-1 text-right font-mono text-muted-foreground">1e-{row.negLogP}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Run pathway enrichment', 'Build response classifier', 'Open in BBrowserX Pro']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockBulkWorkflow({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-background/50">
        <RiArrowRightLine className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
        <span className="text-xs font-medium text-muted-foreground">AI Workflow Recommendation</span>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between p-2 bg-accent/40 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <RiFlashlightLine className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <div>
              <div className="text-xs text-muted-foreground font-medium">ComBat-seq Batch Correction</div>
              <div className="text-[10px] text-muted-foreground">Correct batch effects before re-analysis</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <RiExternalLinkLine className="w-3.5 h-3.5" />
            Run
          </Button>
        </div>
        <div className="flex items-center justify-between p-2 bg-accent/40 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <RiDatabase2Line className="w-4 h-4 text-green-600 dark:text-green-400" />
            <div>
              <div className="text-xs text-muted-foreground font-medium">Talk2Data</div>
              <div className="text-[10px] text-muted-foreground">Validate IFN-γ signature in independent cohort</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <RiExternalLinkLine className="w-3.5 h-3.5" />
            Open
          </Button>
        </div>
      </div>
    </div>
  );
}

function ResultBlockNhood({ onActionClick }: { onActionClick?: (a: string) => void }) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';
  const chartGrid = isDark ? '#2d2d2d' : '#e5e5e5';
  const chartAxis = isDark ? '#a3a3a3' : '#a3a3a3';
  const tooltipStyle = { background: isDark ? '#1e1e1e' : '#ffffff', border: '1px solid ' + (isDark ? '#2d2d2d' : '#e5e5e5'), fontSize: 11, color: isDark ? '#a3a3a3' : '#737373' };

  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiCrosshair2Line className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
          <span className="text-xs font-medium text-muted-foreground">Neighborhood Enrichment at Invasive Margin</span>
        </div>
        <Badge variant="secondary">6 pairs</Badge>
      </div>
      <div className="p-3">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={spatialNhoodData} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 70 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
            <XAxis type="number" tick={{ fontSize: 9 }} stroke={chartAxis} />
            <YAxis type="category" dataKey="pair" tick={{ fontSize: 9 }} stroke={chartAxis} width={65} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="enrichment" radius={[0, 2, 2, 0]}>
              {spatialNhoodData.map((entry, i) => (
                <Cell key={i} fill={entry.enrichment >= 2.5 ? '#a78bfa' : entry.enrichment >= 1.5 ? '#c084fc' : '#64748b'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div className="flex items-center gap-3 mt-1">
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-violet-400" /><span className="text-[10px] text-muted-foreground">Significant (p&lt;0.01)</span></div>
          <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-slate-500" /><span className="text-[10px] text-muted-foreground">Not significant</span></div>
        </div>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Run CellChat on CAF-M2 pair', 'Explore margin in detail', 'Compare with scRNA-seq findings']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockSpatialGenes({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiDatabase2Line className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
          <span className="text-xs font-medium text-muted-foreground">Spatially Variable Genes (Moran&apos;s I)</span>
        </div>
        <Badge variant="secondary">6 top genes</Badge>
      </div>
      <div className="overflow-x-auto p-3">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1 px-1 text-muted-foreground font-medium">Gene</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">Moran&apos;s I</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">Region</th>
            </tr>
          </thead>
          <tbody>
            {spatialVarGenes.map((row) => (
              <tr key={row.gene} className="border-b border-border/50">
                <td className="py-1 px-1 font-mono text-muted-foreground">{row.gene}</td>
                <td className={`py-1 px-1 text-right font-mono ${row.moransI > 0 ? 'text-violet-600 dark:text-violet-400' : 'text-sky-600 dark:text-sky-400'}`}>{row.moransI.toFixed(2)}</td>
                <td className="py-1 px-1 text-right text-muted-foreground">{row.region}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Visualize CXCL12 spatially', 'Run CellChat analysis', 'Open in BBrowserX Pro']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockCellChat({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <RiLineChartLine className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
          <span className="text-xs font-medium text-muted-foreground">Key Cell-Cell Communication (Margin Niche)</span>
        </div>
        <Badge variant="secondary">5 LR pairs</Badge>
      </div>
      <div className="overflow-x-auto p-3">
        <table className="w-full text-[11px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-1 px-1 text-muted-foreground font-medium">Sender</th>
              <th className="text-left py-1 px-1 text-muted-foreground font-medium">Ligand → Receptor</th>
              <th className="text-left py-1 px-1 text-muted-foreground font-medium">Receiver</th>
              <th className="text-right py-1 px-1 text-muted-foreground font-medium">p-value</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-border/50"><td className="py-1 px-1 text-muted-foreground">CAF</td><td className="py-1 px-1 font-mono text-amber-600 dark:text-amber-400">CSF1 → CSF1R</td><td className="py-1 px-1 text-muted-foreground">M2 Macro</td><td className="py-1 px-1 text-right font-mono text-muted-foreground">&lt;0.001</td></tr>
            <tr className="border-b border-border/50"><td className="py-1 px-1 text-muted-foreground">CAF</td><td className="py-1 px-1 font-mono text-amber-600 dark:text-amber-400">CXCL12 → CXCR4</td><td className="py-1 px-1 text-muted-foreground">T cell</td><td className="py-1 px-1 text-right font-mono text-muted-foreground">&lt;0.001</td></tr>
            <tr className="border-b border-border/50"><td className="py-1 px-1 text-muted-foreground">M2 Macro</td><td className="py-1 px-1 font-mono text-violet-600 dark:text-violet-400">TGFβ1 → TGFBR2</td><td className="py-1 px-1 text-muted-foreground">CAF</td><td className="py-1 px-1 text-right font-mono text-muted-foreground">&lt;0.001</td></tr>
            <tr className="border-b border-border/50"><td className="py-1 px-1 text-muted-foreground">M2 Macro</td><td className="py-1 px-1 font-mono text-violet-600 dark:text-violet-400">PD-L1 → PD-1</td><td className="py-1 px-1 text-muted-foreground">T cell</td><td className="py-1 px-1 text-right font-mono text-muted-foreground">&lt;0.001</td></tr>
            <tr className="border-b border-border/50"><td className="py-1 px-1 text-muted-foreground">CAF</td><td className="py-1 px-1 font-mono text-amber-600 dark:text-amber-400">JAG1 → NOTCH3</td><td className="py-1 px-1 text-muted-foreground">T cell</td><td className="py-1 px-1 text-right font-mono text-muted-foreground">0.003</td></tr>
          </tbody>
        </table>
      </div>
      <div className="px-3 py-2 border-t border-border bg-background/30">
        <AIActionChips actions={['Disrupt CSF1R axis', 'Test dual CAF+M2 targeting', 'Search NCT04571980']} onAction={onActionClick} />
      </div>
    </div>
  );
}

function ResultBlockSpatialWorkflow({ onActionClick }: { onActionClick?: (a: string) => void }) {
  return (
    <div className="bg-background border border-border rounded-xl overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-background/50">
        <RiArrowRightLine className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
        <span className="text-xs font-medium text-muted-foreground">AI Workflow Recommendation</span>
      </div>
      <div className="p-3 space-y-2">
        <div className="flex items-center justify-between p-2 bg-accent/40 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <RiFlashlightLine className="w-4 h-4 text-violet-600 dark:text-violet-400" />
            <div>
              <div className="text-xs text-muted-foreground font-medium">CellChat Analysis</div>
              <div className="text-[10px] text-muted-foreground">Spatial cell-cell communication</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <RiExternalLinkLine className="w-3.5 h-3.5" />
            Open
          </Button>
        </div>
        <div className="flex items-center justify-between p-2 bg-accent/40 rounded-lg border border-border">
          <div className="flex items-center gap-2">
            <RiDatabase2Line className="w-4 h-4 text-green-600 dark:text-green-400" />
            <div>
              <div className="text-xs text-muted-foreground font-medium">Talk2Data</div>
              <div className="text-[10px] text-muted-foreground">Find similar spatial profiles</div>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <RiExternalLinkLine className="w-3.5 h-3.5" />
            Open
          </Button>
        </div>
      </div>
    </div>
  );
}
