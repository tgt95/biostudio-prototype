'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  RiSendPlane2Fill,
  RiUserLine,
  RiRobot2Line,
  RiCheckboxCircleLine,
  RiSparklingLine,
  RiFocus3Line,
  RiFileTextLine,
  RiBookOpenLine,
  RiBarChartLine,
  RiBrainLine,
  RiFileList3Line,
  RiArrowRightLine,
  RiFlaskLine,
  RiMicroscopeLine,
  RiCloseLine,
} from '@remixicon/react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  chatMessages,
  literatureRefs,
  analysisResults,
  predictionResults,
  nextSteps,
  reportContent,
  type ChatMessage,
} from '../data/mockData';

interface AIAssistantPanelProps {
  selectedThreadId: string;
  onActionClick?: (action: string) => void;
  onClose?: () => void;
}

type TabType = 'chat' | 'overview' | 'data' | 'literature' | 'analysis' | 'prediction' | 'report' | 'next-steps';

const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: 'chat', label: 'Chat', icon: RiSparklingLine },
  { id: 'overview', label: 'Overview', icon: RiFocus3Line },
  { id: 'data', label: 'Data', icon: RiFileTextLine },
  { id: 'literature', label: 'Literature', icon: RiBookOpenLine },
  { id: 'analysis', label: 'Analysis', icon: RiBarChartLine },
  { id: 'prediction', label: 'Prediction', icon: RiBrainLine },
  { id: 'report', label: 'Report', icon: RiFileList3Line },
  { id: 'next-steps', label: 'Next Steps', icon: RiArrowRightLine },
];

export default function AIAssistantPanel({ selectedThreadId, onActionClick, onClose }: AIAssistantPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [inputValue, setInputValue] = useState('');
  const [localMessages, setLocalMessages] = useState<ChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const messages = chatMessages[selectedThreadId] || [];
  const allMessages = [...messages, ...localMessages];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [allMessages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;
    const newMsg: ChatMessage = {
      id: `local-${Date.now()}`,
      role: 'user',
      content: inputValue,
      timestamp: 'Just now',
    };
    setLocalMessages((prev) => [...prev, newMsg]);
    setInputValue('');

    setTimeout(() => {
      const aiReply: ChatMessage = {
        id: `local-ai-${Date.now()}`,
        role: 'ai',
        content: 'I\'m analyzing your query in the context of this notebook. Looking at the melanoma scRNA-seq data, I can help explain cell clusters, suggest follow-up analyses, compare with Talk2Data references, or generate report text.',
        timestamp: 'Just now',
      };
      setLocalMessages((prev) => [...prev, aiReply]);
    }, 1200);
  };

  const renderMessageContent = (content: string) => {
    const lines = content.split('\n');
    return lines.map((line, i) => {
      if (line.startsWith('**') && line.includes(':')) {
        const [label, ...rest] = line.replace(/\*\*/g, '').split(':');
        return (
          <div key={i} className="mt-2 mb-1">
            <span className="font-semibold text-green-500">{label}:</span>
            <span className="text-muted-foreground">{rest.join(':')}</span>
          </div>
        );
      }
      if (line.startsWith('- ')) {
        return (
          <div key={i} className="ml-3 text-muted-foreground text-sm leading-relaxed">
            &bull; {line.replace('- ', '')}
          </div>
        );
      }
      if (line.trim() === '') return <div key={i} className="h-1" />;
      return (
        <div key={i} className="text-muted-foreground text-sm leading-relaxed">
          {line.replace(/\*\*/g, '').replace(/`/g, '')}
        </div>
      );
    });
  };

  const litRefs = literatureRefs[selectedThreadId] || [];
  const analyses = analysisResults[selectedThreadId] || [];
  const predictions = predictionResults[selectedThreadId] || [];
  const report = reportContent[selectedThreadId];
  const steps = nextSteps[selectedThreadId] || [];

  return (
    <div className="w-96 border-l border-border flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border bg-background/50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-green-600 to-green-700 flex items-center justify-center">
            <RiSparklingLine className="w-3 h-3 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-foreground">BioStudio AI</h3>
            <p className="text-[10px] text-muted-foreground">Scientist copilot</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="p-1 text-muted-foreground hover:text-muted-foreground">
            <RiCloseLine className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as TabType)} className="flex flex-col flex-1 min-h-0">
        <TabsList className="flex w-full justify-start overflow-x-auto h-auto p-0 bg-transparent border-b border-border rounded-none scrollbar-hide">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="flex items-center gap-1 px-2.5 py-2 text-[10px] font-medium whitespace-nowrap rounded-none border-b-2 border-transparent transition-colors data-[state=active]:text-green-600 data-[state=active]:dark:text-green-400 data-[state=active]:border-b-2 data-[state=active]:border-green-600 data-[state=active]:dark:border-green-400 data-[state=active]:bg-green-600/5 data-[state=active]:dark:bg-green-500/5 text-muted-foreground hover:text-muted-foreground hover:bg-accent/40"
            >
              <tab.icon className="w-3 h-3" />
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="chat" className="flex flex-col flex-1 min-h-0 mt-0">
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
            {allMessages.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <RiSparklingLine className="w-8 h-8 text-muted-foreground/60 mb-2" />
                <p className="text-xs text-muted-foreground">Ask about this notebook...</p>
              </div>
            )}
            {allMessages.map((msg) => (
              <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user' ? 'hover:bg-accent' : 'bg-gradient-to-br from-green-600 to-green-700'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <RiUserLine className="w-2.5 h-2.5 text-muted-foreground" />
                  ) : (
                    <RiRobot2Line className="w-2.5 h-2.5 text-primary-foreground" />
                  )}
                </div>
                <div className={`flex-1 max-w-[90%] ${msg.role === 'user' ? 'items-end' : ''}`}>
                  <div
                    className={`px-2.5 py-2 rounded-xl text-xs ${
                      msg.role === 'user'
                        ? 'bg-accent text-foreground rounded-tr-sm'
                        : 'bg-accent/50 border border-border text-muted-foreground rounded-tl-sm'
                    }`}
                  >
                    {msg.role === 'ai' ? renderMessageContent(msg.content) : <p>{msg.content}</p>}
                  </div>
                  <div className="mt-0.5 text-[12px] text-muted-foreground/60 px-1">{msg.timestamp}</div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="px-3 py-2 border-t border-border">
            <div className="flex flex-wrap gap-1">
              {['Explain cell', 'Find similar', 'Compare HCA', 'Run BBrowserX', 'Write paragraph'].map((action) => (
                <button
                  key={action}
                  onClick={() => {
                    setInputValue(action);
                    onActionClick?.(action);
                  }}
                  className="text-[12px] px-2 py-1 text-muted-foreground bg-background border border-border rounded-full hover:border-green-600/40 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>

          <div className="px-3 py-2 border-t border-border bg-background/50">
            <div className="flex items-end gap-1.5 bg-background border border-border rounded-lg px-2 py-1.5 focus-within:ring-1 focus-within:ring-ring">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask about this notebook..."
                className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground resize-none outline-none min-h-[20px] max-h-20"
                rows={1}
              />
              <button
                onClick={handleSend}
                disabled={!inputValue.trim()}
                className="p-1 bg-green-700 hover:bg-green-600 disabled:bg-accent disabled:text-muted-foreground/60 text-primary-foreground rounded-md transition-colors"
              >
                <RiSendPlane2Fill className="w-3 h-3" />
              </button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="overview" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            <SectionCard title="Objective" icon={RiFocus3Line} color="text-primary">
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Identify cell populations and molecular signatures associated with anti-PD-1 resistance in melanoma using single-cell transcriptomics.
              </p>
            </SectionCard>
            <SectionCard title="Hypothesis" icon={RiBrainLine} color="text-violet-600 dark:text-violet-400">
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Exhausted CD8+ T cells and macrophage inflammatory signaling create an immunosuppressive microenvironment that drives anti-PD-1 resistance.
              </p>
            </SectionCard>
            <div className="bg-accent/50 rounded p-2.5 border border-border">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[11px] font-medium text-muted-foreground">Confidence</span>
                <span className="text-xs font-bold text-green-600 dark:text-green-400">0.72</span>
              </div>
              <div className="w-full bg-accent rounded-full h-1.5">
                <div className="bg-gradient-to-r from-green-600 to-green-500 h-1.5 rounded-full" style={{ width: '72%' }} />
              </div>
            </div>
            <SectionCard title="Conclusion" icon={RiCheckboxCircleLine} color="text-green-600 dark:text-green-400">
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Non-responders show 2.3x more exhausted CD8+ T cells (42% vs 18%) and M2 macrophages (28% vs 12%).
              </p>
            </SectionCard>
          </div>
        </TabsContent>

        <TabsContent value="data" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            <SectionCard title="Dataset" icon={RiFileTextLine} color="text-primary">
              <div className="space-y-1 text-[11px]">
                <div className="flex justify-between"><span className="text-muted-foreground">Modality</span><span className="text-muted-foreground">scRNA-seq (10x)</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Cells</span><span className="text-muted-foreground">12,847</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Genes</span><span className="text-muted-foreground">33,694</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Patients</span><span className="text-muted-foreground">4 (2R, 2NR)</span></div>
              </div>
            </SectionCard>
            <QualityBar label="Sample IDs" value={100} />
            <QualityBar label="Batch IDs" value={50} />
            <QualityBar label="Clinical metadata" value={75} />
          </div>
        </TabsContent>

        <TabsContent value="literature" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            {litRefs.map((lit) => (
              <div key={lit.id} className="p-2.5 bg-accent/40 rounded border border-border">
                <div className="flex justify-between gap-1">
                  <h4 className="text-[11px] font-medium text-muted-foreground leading-snug">{lit.title}</h4>
                  <span className="text-[12px] text-muted-foreground shrink-0">{lit.year}</span>
                </div>
                <p className="text-[12px] text-muted-foreground">{lit.authors} &middot; {lit.journal}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <div className="w-10 bg-accent rounded-full h-1"><div className="bg-blue-600 h-1 rounded-full" style={{ width: `${lit.relevance * 100}%` }} /></div>
                  <span className="text-[12px] text-primary">{Math.round(lit.relevance * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            {analyses.map((ana) => (
              <div key={ana.id} className="p-2.5 bg-accent/40 rounded border border-border">
                <div className="flex items-center gap-1.5 mb-1">
                  <RiFlaskLine className="w-3 h-3 text-amber-600 dark:text-amber-400" />
                  <span className="text-[11px] font-semibold text-muted-foreground">{ana.title}</span>
                </div>
                <span className="text-[12px] text-muted-foreground">{ana.method}</span>
                <div className="space-y-0.5 mt-1.5">
                  {ana.findings.map((f, i) => (
                    <div key={i} className="flex items-start gap-1 text-[10px] text-muted-foreground">
                      <RiCheckboxCircleLine className="w-2.5 h-2.5 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="prediction" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            {predictions.map((pred) => (
              <div key={pred.id} className="p-2.5 bg-accent/40 rounded border border-border">
                <div className="flex justify-between mb-1">
                  <span className="text-[12px] font-medium text-violet-600 dark:text-violet-400 uppercase">{pred.category}</span>
                  <span className={`text-xs font-bold ${pred.confidence >= 0.8 ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}`}>
                    {Math.round(pred.confidence * 100)}%
                  </span>
                </div>
                <p className="text-[11px] text-muted-foreground mb-1">{pred.prediction}</p>
                <div className="w-full bg-accent rounded-full h-1 mb-1.5">
                  <div className={`h-1 rounded-full ${pred.confidence >= 0.8 ? 'bg-green-600 dark:bg-green-500' : 'bg-amber-600 dark:bg-amber-500'}`} style={{ width: `${pred.confidence * 100}%` }} />
                </div>
                <div className="space-y-0.5">
                  {pred.evidence.map((ev, i) => (
                    <div key={i} className="flex items-start gap-1 text-[12px] text-muted-foreground">
                      <RiCheckboxCircleLine className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 shrink-0" />
                      {ev}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="report" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            <div className="p-2.5 bg-accent/40 rounded border border-border">
              <h4 className="text-[11px] font-semibold text-foreground mb-1.5">{report?.title}</h4>
              <ReportSection title="Objective"><p className="text-[10px] text-muted-foreground">{report?.objective}</p></ReportSection>
              <ReportSection title="Methods"><p className="text-[10px] text-muted-foreground">{report?.methods}</p></ReportSection>
              <ReportSection title="Results"><p className="text-[10px] text-muted-foreground">{report?.results}</p></ReportSection>
              <div className="flex gap-1.5 mt-2">
                <button className="text-[12px] px-2 py-1 bg-green-600/20 dark:bg-green-500/20 text-green-600 dark:text-green-400 border border-green-600/30 rounded">Export MD</button>
                <button className="text-[12px] px-2 py-1 bg-accent text-muted-foreground border border-border rounded">Export DOCX</button>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="next-steps" className="flex-1 overflow-y-auto mt-0">
          <div className="p-3 space-y-2">
            {steps.map((step) => (
              <div key={step.id} className="p-2.5 bg-accent/40 rounded border border-border">
                <div className="flex justify-between mb-0.5">
                  <span className={`text-[12px] font-medium uppercase ${step.priority === 'high' ? 'text-destructive' : step.priority === 'medium' ? 'text-amber-600 dark:text-amber-400' : 'text-muted-foreground'}`}>
                    {step.priority}
                  </span>
                  <span className="text-[12px] text-muted-foreground/60">{step.tool}</span>
                </div>
                <p className="text-[11px] text-muted-foreground mb-1">{step.action}</p>
                <button className="text-[12px] px-2 py-1 bg-accent text-muted-foreground rounded border border-border hover:bg-accent flex items-center gap-1">
                  <RiMicroscopeLine className="w-4 h-4" />
                  Run
                </button>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SectionCard({ title, icon: Icon, color, children }: { title: string; icon: React.ElementType; color: string; children: React.ReactNode }) {
  return (
    <div className="p-2.5 bg-accent/40 rounded border border-border">
      <div className="flex items-center gap-1.5 mb-1">
        <Icon className={`w-3 h-3 ${color}`} />
        <h4 className="text-[10px] font-semibold text-muted-foreground">{title}</h4>
      </div>
      {children}
    </div>
  );
}

function QualityBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[12px] text-muted-foreground w-24">{label}</span>
      <div className="flex-1 bg-accent rounded-full h-1">
        <div className={`h-1 rounded-full ${value >= 80 ? 'bg-green-600 dark:bg-green-500' : value >= 50 ? 'bg-amber-600 dark:bg-amber-500' : 'bg-destructive'}`} style={{ width: `${value}%` }} />
      </div>
      <span className="text-[12px] text-muted-foreground w-5 text-right">{value}%</span>
    </div>
  );
}

function ReportSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-1.5">
      <h5 className="text-[12px] font-semibold text-muted-foreground uppercase mb-0.5">{title}</h5>
      {children}
    </div>
  );
}
