'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  RiFocus3Line,
  RiFileTextLine,
  RiBookOpenLine,
  RiBarChartLine,
  RiBrainLine,
  RiFileList3Line,
  RiArrowRightLine,
  RiExternalLinkLine,
  RiCheckboxCircleLine,
  RiAlertLine,
  RiInformationLine,
  RiDownloadLine,
  RiFlaskLine,
  RiMicroscopeLine,
  RiLink,
  RiDnaLine,
  RiPulseLine,
  RiDatabase2Line,
  RiCrosshair2Line,
} from '@remixicon/react';
import {
  literatureRefs,
  analysisResults,
  predictionResults,
  nextSteps,
  reportContent,
  evidenceItems,
  threadOverviews,
  threadDataInfo,
} from '../data/mockData';

type TabType = 'overview' | 'data' | 'literature' | 'analysis' | 'evidence' | 'prediction' | 'report' | 'next-steps';

interface ResearchPanelProps {
  selectedThreadId: string;
}

export default function ResearchPanel({ selectedThreadId }: ResearchPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  const litRefs = literatureRefs[selectedThreadId] || [];
  const analyses = analysisResults[selectedThreadId] || [];
  const predictions = predictionResults[selectedThreadId] || [];
  const evidence = evidenceItems[selectedThreadId] || [];
  const report = reportContent[selectedThreadId];
  const steps = nextSteps[selectedThreadId] || [];
  const overview = threadOverviews[selectedThreadId];
  const dataInfo = threadDataInfo[selectedThreadId];

  return (
    <div className="w-80 border-l border-border flex flex-col h-full">
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabType)} className="flex-1 min-h-0">
        <TabsList variant="line" className="w-full overflow-x-auto flex-nowrap justify-start">
          <TabsTrigger value="overview" className="flex-none">Overview</TabsTrigger>
          <TabsTrigger value="data" className="flex-none">Data</TabsTrigger>
          <TabsTrigger value="literature" className="flex-none">Literature</TabsTrigger>
          <TabsTrigger value="analysis" className="flex-none">Analysis</TabsTrigger>
          <TabsTrigger value="evidence" className="flex-none">Evidence</TabsTrigger>
          <TabsTrigger value="prediction" className="flex-none">Predict</TabsTrigger>
          <TabsTrigger value="report" className="flex-none">Report</TabsTrigger>
          <TabsTrigger value="next-steps" className="flex-none">Next</TabsTrigger>
        </TabsList>

        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          <TabsContent value="overview" className="flex-none">
            {overview ? (
              <div className="space-y-4">
                <SectionCard title="Objective" icon={RiFocus3Line} color="text-sky-600 dark:text-sky-400">
                  <p className="text-xs text-muted-foreground leading-relaxed">{overview.objective}</p>
                </SectionCard>

                <SectionCard title="Hypothesis" icon={RiBrainLine} color="text-violet-600 dark:text-violet-400">
                  <p className="text-xs text-muted-foreground leading-relaxed">{overview.hypothesis}</p>
                </SectionCard>

                <SectionCard title="Current Conclusion" icon={RiCheckboxCircleLine} color="text-green-600 dark:text-green-400">
                  <p className="text-xs text-muted-foreground leading-relaxed">{overview.conclusion}</p>
                </SectionCard>

                <div className="bg-accent/50 rounded-lg p-3 border border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-muted-foreground">Confidence</span>
                    <Badge variant="secondary">{overview.confidence.toFixed(2)}</Badge>
                  </div>
                  <div className="h-1.5 bg-accent rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${overview.confidence >= 0.8 ? 'bg-green-500' : overview.confidence >= 0.6 ? 'bg-orange-500' : 'bg-red-500'}`}
                      style={{ width: `${overview.confidence * 100}%` }}
                    />
                  </div>
                  {overview.caveat && (
                    <div className="mt-2 flex items-start gap-1.5 rounded-md bg-amber-600/10 dark:bg-amber-500/10 p-2 text-xs text-amber-600 dark:text-amber-400">
                      <RiAlertLine className="w-3 h-3 shrink-0 mt-0.5" />
                      <span>{overview.caveat}</span>
                    </div>
                  )}
                </div>

                <SectionCard title="Novelty Statement" icon={RiInformationLine} color="text-amber-600 dark:text-amber-400">
                  <p className="text-xs text-muted-foreground leading-relaxed">{overview.novelty}</p>
                </SectionCard>
              </div>
            ) : (
              <EmptyState message="Select a research thread to view overview." />
            )}
          </TabsContent>

          <TabsContent value="data" className="flex-none">
            {dataInfo ? (
              <div className="space-y-3">
                <SectionCard title="Dataset" icon={RiFileTextLine} color="text-sky-600 dark:text-sky-400">
                  <div className="space-y-1.5 text-xs">
                    <DataRow label="Modality" value={dataInfo.modality} />
                    {dataInfo.cells && <DataRow label="Cells" value={dataInfo.cells} />}
                    {dataInfo.genes && <DataRow label="Genes" value={dataInfo.genes} />}
                    <DataRow label="Samples" value={dataInfo.samples} />
                    <DataRow label="Groups" value={dataInfo.groups} />
                    <DataRow label="Platform" value={dataInfo.platform} />
                  </div>
                </SectionCard>

                <SectionCard title="Metadata Quality" icon={RiCheckboxCircleLine} color="text-green-600 dark:text-green-400">
                  <div className="space-y-2">
                    {dataInfo.qualityBars.map((qb) => (
                      <QualityBar key={qb.label} label={qb.label} value={qb.value} />
                    ))}
                  </div>
                </SectionCard>

                <SectionCard title="Uploaded Files" icon={RiFileTextLine} color="text-amber-600 dark:text-amber-400">
                  <div className="space-y-2">
                    {dataInfo.files.map((f) => (
                      <div
                        key={f.name}
                        className="flex items-center justify-between p-2 bg-accent/40 rounded border border-border"
                      >
                        <span className="text-xs text-muted-foreground truncate">{f.name}</span>
                        <span className="text-[10px] text-muted-foreground">{f.size}</span>
                      </div>
                    ))}
                  </div>
                </SectionCard>
              </div>
            ) : (
              <EmptyState message="No data info available for this thread." />
            )}
          </TabsContent>

          <TabsContent value="literature" className="flex-none">
            <div className="space-y-3">
              {litRefs.length === 0 ? (
                <EmptyState message="No literature references for this thread yet." />
              ) : (
                litRefs.map((lit) => (
                  <div
                    key={lit.id}
                    className="p-3 bg-accent/40 rounded-lg border border-border hover:border-ring transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-xs font-medium text-muted-foreground leading-snug">{lit.title}</h4>
                      <span className="text-[10px] text-muted-foreground shrink-0">{lit.year}</span>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{lit.authors}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-0.5 italic">{lit.journal}</p>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] text-muted-foreground">Relevance</span>
                        <div className="w-16 h-1 bg-accent rounded-full overflow-hidden">
                          <div className="h-full rounded-full bg-blue-500" style={{ width: `${lit.relevance * 100}%` }} />
                        </div>
                        <Badge variant="secondary">{Math.round(lit.relevance * 100)}%</Badge>
                      </div>
                      {lit.doi && (
                        <button className="text-[10px] text-muted-foreground hover:text-sky-600 dark:hover:text-sky-400 flex items-center gap-0.5">
                          <RiExternalLinkLine className="w-2.5 h-2.5" />
                          DOI
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="analysis" className="flex-none">
            <div className="space-y-3">
              {analyses.length === 0 ? (
                <EmptyState message="No analyses completed for this thread yet." />
              ) : (
                analyses.map((ana) => (
                  <div
                    key={ana.id}
                    className="p-3 bg-accent/40 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <RiFlaskLine className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <h4 className="text-xs font-semibold text-muted-foreground">{ana.title}</h4>
                    </div>
                    <div className="text-[10px] text-muted-foreground mb-2">
                      <span className="text-muted-foreground">Method:</span> {ana.method}
                    </div>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {Object.entries(ana.parameters).map(([k, v]) => (
                        <Badge key={k} variant="outline">
                          {k}={String(v)}
                        </Badge>
                      ))}
                    </div>
                    <div className="space-y-1">
                      {ana.findings.map((finding, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[11px] text-muted-foreground">
                          <RiCheckboxCircleLine className="w-3 h-3 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                          <span className="leading-relaxed">{finding}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="evidence" className="flex-none">
            <div className="space-y-3">
              {evidence.length === 0 ? (
                <EmptyState message="No evidence linked for this thread yet." />
              ) : (
                <>
                  {['cell', 'gene', 'pathway', 'cohort', 'output'].map((cat) => {
                    const items = evidence.filter((e) => e.category === cat);
                    if (items.length === 0) return null;
                    const iconMap: Record<string, any> = { cell: RiMicroscopeLine, gene: RiDnaLine, pathway: RiPulseLine, cohort: RiDatabase2Line, output: RiCrosshair2Line };
                    const colorMap: Record<string, string> = { cell: 'text-sky-600 dark:text-sky-400', gene: 'text-green-600 dark:text-green-400', pathway: 'text-amber-600 dark:text-amber-400', cohort: 'text-violet-600 dark:text-violet-400', output: 'text-sky-600 dark:text-sky-400' };
                    const labelMap: Record<string, string> = { cell: 'Cells / Clusters', gene: 'Genes / Markers', pathway: 'Pathways', cohort: 'Cohorts / Datasets', output: 'Notebook Outputs' };
                    const Icon = iconMap[cat];
                    return (
                      <div key={cat} className="space-y-2">
                        <div className="flex items-center gap-1.5">
                          <Icon className={`w-3.5 h-3.5 ${colorMap[cat]}`} />
                          <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">{labelMap[cat]}</h4>
                        </div>
                        {items.map((item) => (
                          <div key={item.id} className="p-2.5 bg-accent/40 rounded-lg border border-border hover:border-ring transition-colors">
                            <div className="flex items-center justify-between mb-0.5">
                              <span className="text-xs font-medium text-muted-foreground">{item.name}</span>
                              {item.confidence && (
                                <Badge variant="outline">{(item.confidence * 100).toFixed(0)}%</Badge>
                              )}
                            </div>
                            <p className="text-[10px] text-muted-foreground leading-relaxed">{item.description}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-[12px] text-muted-foreground/60">Source: {item.source}</span>
                              {item.value && <span className="text-[12px] text-muted-foreground">{item.value}</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          </TabsContent>

          <TabsContent value="prediction" className="flex-none">
            <div className="space-y-3">
              {predictions.length === 0 ? (
                <EmptyState message="No predictions generated for this thread yet." />
              ) : (
                predictions.map((pred) => (
                  <div
                    key={pred.id}
                    className="p-3 bg-accent/40 rounded-lg border border-border"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="outline" className="text-violet-600 dark:text-violet-400">{pred.category}</Badge>
                      <Badge
                        variant="outline"
                        className={pred.confidence >= 0.8 ? 'text-green-600 dark:text-green-400' : pred.confidence >= 0.6 ? 'text-amber-600 dark:text-amber-400' : 'text-destructive'}
                      >
                        {Math.round(pred.confidence * 100)}%
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium leading-relaxed mb-2">
                      {pred.prediction}
                    </p>
                    <div className="h-1.5 bg-accent rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${pred.confidence >= 0.8 ? 'bg-green-500' : pred.confidence >= 0.6 ? 'bg-orange-500' : 'bg-red-500'}`}
                        style={{ width: `${pred.confidence * 100}%` }}
                      />
                    </div>
                    <div className="space-y-1 mt-3 mb-2">
                      <span className="text-[10px] text-muted-foreground font-medium">Evidence</span>
                      {pred.evidence.map((ev, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
                          <RiCheckboxCircleLine className="w-2.5 h-2.5 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                          {ev}
                        </div>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <span className="text-[10px] text-muted-foreground font-medium">Caveats</span>
                      {pred.caveats.map((caveat, i) => (
                        <div key={i} className="flex items-start gap-1.5 text-[10px] text-muted-foreground">
                          <RiAlertLine className="w-2.5 h-2.5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
                          {caveat}
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="report" className="flex-none">
            <div className="space-y-3">
              <div className="p-3 bg-accent/40 rounded-lg border border-border">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-foreground">{report?.title}</h3>
                  <button className="p-1.5 text-muted-foreground hover:text-foreground transition-colors">
                    <RiDownloadLine className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-3">
                  <ReportSection title="Objective">
                    <p className="text-xs text-muted-foreground leading-relaxed">{report?.objective}</p>
                  </ReportSection>
                  <ReportSection title="Methods">
                    <p className="text-xs text-muted-foreground leading-relaxed">{report?.methods}</p>
                  </ReportSection>
                  <ReportSection title="Results">
                    <p className="text-xs text-muted-foreground leading-relaxed">{report?.results}</p>
                  </ReportSection>
                  <ReportSection title="Conclusion">
                    <p className="text-xs text-muted-foreground leading-relaxed">{report?.conclusion}</p>
                  </ReportSection>
                </div>
                <Separator className="my-3" />
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="cursor-pointer hover:bg-accent">Export Markdown</Badge>
                  <Badge variant="outline" className="cursor-pointer hover:bg-accent">Export DOCX</Badge>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="next-steps" className="flex-none">
            <div className="space-y-3">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className="p-3 bg-accent/40 rounded-lg border border-border hover:border-ring transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="flex items-center gap-1.5 text-[10px]">
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        step.priority === 'high' ? 'bg-red-500' : step.priority === 'medium' ? 'bg-orange-500' : 'bg-gray-400'
                      }`} />
                      <span className={step.priority === 'high' ? 'text-destructive' : step.priority === 'medium' ? 'text-amber-600 dark:text-amber-400' : 'text-muted-foreground'}>
                        {step.priority} priority
                      </span>
                    </span>
                    <span className="text-[10px] text-muted-foreground/60">{step.tool}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{step.action}</p>
                  <Badge variant="outline" className="cursor-pointer hover:bg-accent">
                    <RiMicroscopeLine className="w-2.5 h-2.5" />
                    Run in {step.tool}
                  </Badge>
                </div>
              ))}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

function SectionCard({ title, icon: Icon, color, children }: { title: string; icon: typeof RiFocus3Line; color: string; children: React.ReactNode }) {
  return (
    <div className="p-3 bg-accent/40 rounded-lg border border-border">
      <div className="flex items-center gap-2 mb-2">
        <Icon className={`w-3.5 h-3.5 ${color}`} />
        <h4 className="text-xs font-semibold text-muted-foreground">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-muted-foreground">{value}</span>
    </div>
  );
}

function QualityBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[10px] text-muted-foreground w-28">{label}</span>
      <div className="flex-1 h-1.5 bg-accent rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${value >= 80 ? 'bg-green-500' : value >= 50 ? 'bg-orange-500' : 'bg-red-500'}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="text-[10px] text-muted-foreground w-6 text-right">{value}%</span>
    </div>
  );
}

function ReportSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1">{title}</h4>
      {children}
    </div>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-8 text-center">
      <RiInformationLine className="w-6 h-6 text-muted-foreground/60 mb-2" />
      <p className="text-xs text-muted-foreground">{message}</p>
    </div>
  );
}
