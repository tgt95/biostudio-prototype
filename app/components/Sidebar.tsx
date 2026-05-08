'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import {
  RiSunLine,
  RiMoonLine,
  RiArrowDownSLine,
  RiArrowRightSLine,
  RiAddLine,
  RiDashboardLine,
  RiFolderLine,
  RiDatabase2Line,
  RiSettings3Line,
  RiTeamLine,
  RiFlaskLine,
  RiMicroscopeLine,
  RiPulseLine,
  RiGlobeLine,
  RiFileTextLine,
  RiTerminalBoxLine,
  RiBugLine,
  RiTableLine,
} from '@remixicon/react';
import { workspaces, researchThreads, projects, type ResearchThread } from '../data/mockData';

type ViewType = 'research' | 'projects' | 'notebook' | 'files' | 'catalogs' | 'environments' | 'debugger' | 'toc';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (v: ViewType) => void;
  selectedThreadId: string;
  setSelectedThreadId: (id: string) => void;
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  currentWorkspace: string;
  setCurrentWorkspace: (id: string) => void;
}

export default function Sidebar({
  activeView,
  setActiveView,
  selectedThreadId,
  setSelectedThreadId,
  selectedProjectId,
  setSelectedProjectId,
  currentWorkspace,
  setCurrentWorkspace,
}: SidebarProps) {
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    workspace: true,
    research: true,
    projects: true,
  });
  const [workspaceDropdownOpen, setWorkspaceDropdownOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const currentWs = workspaces.find((w) => w.id === currentWorkspace) || workspaces[0];

  const navItems = [
    { id: 'research' as ViewType, label: 'AI Research', icon: RiFlaskLine, color: 'text-green-600 dark:text-green-400' },
    { id: 'projects' as ViewType, label: 'Projects', icon: RiFolderLine, color: 'text-primary' },
    { id: 'files' as ViewType, label: 'File Browser', icon: RiFileTextLine, color: 'text-amber-600 dark:text-amber-400' },
    { id: 'catalogs' as ViewType, label: 'Catalogs', icon: RiDatabase2Line, color: 'text-violet-600 dark:text-violet-400' },
    { id: 'environments' as ViewType, label: 'Environments', icon: RiTerminalBoxLine, color: 'text-sky-600 dark:text-sky-400' },
    { id: 'debugger' as ViewType, label: 'Debugger', icon: RiBugLine, color: 'text-destructive' },
    { id: 'toc' as ViewType, label: 'Table of Contents', icon: RiTableLine, color: 'text-muted-foreground' },
  ];

  const getAssayIcon = (type: ResearchThread['assayType']) => {
    switch (type) {
      case 'scRNA-seq':
        return <RiMicroscopeLine className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />;
      case 'Bulk RNA-seq':
        return <RiPulseLine className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />;
      case 'Spatial transcriptomics':
        return <RiGlobeLine className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />;
      default:
        return <RiFlaskLine className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />;
    }
  };

  return (
    <div className="w-64 border-r border-border flex flex-col h-full text-sm">
      <div className="p-3 border-b border-border">
        <div className="relative">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setWorkspaceDropdownOpen(!workspaceDropdownOpen)}
            className="w-full justify-start"
          >
            <RiDashboardLine className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <div className="flex-1 min-w-0 text-left">
              <div className="font-medium text-foreground truncate">{currentWs.name}</div>
              <div className="text-[10px] text-muted-foreground">{currentWs.role}</div>
            </div>
            <RiArrowDownSLine className="w-4 h-4" />
          </Button>

          {workspaceDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-background border border-border rounded-xl shadow-md z-50 p-1">
              {workspaces.map((ws) => (
                <button
                  key={ws.id}
                  onClick={() => {
                    setCurrentWorkspace(ws.id);
                    setWorkspaceDropdownOpen(false);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 hover:bg-muted transition-colors text-left rounded-lg ${
                    ws.id === currentWorkspace ? 'bg-muted' : ''
                  }`}
                >
                  <RiDashboardLine className="w-4 h-4 text-sky-600 dark:text-sky-400" />
                  <div className="flex-1 min-w-0">
                    <div className="text-foreground truncate">{ws.name}</div>
                    <div className="text-[10px] text-muted-foreground">{ws.role} &middot; {ws.type}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* <div className="p-2 space-y-0.5">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => {
              setActiveView(item.id);
              if (item.id === 'research') setSelectedProjectId(null);
            }}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors text-left ${
              activeView === item.id
                ? 'bg-accent text-foreground font-medium'
                : 'text-muted-foreground hover:bg-accent/60 hover:text-foreground'
            }`}
          >
            <item.icon className={`w-4 h-4 ${item.color}`} />
            <span>{item.label}</span>
          </button>
        ))}
      </div> */}

      <div className="flex-1 overflow-y-auto">
        <div className="mt-2">
          <button
            onClick={() => toggleSection('research')}
            className="w-full flex items-center gap-1 px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider hover:text-muted-foreground"
          >
            {expandedSections.research ? (
              <RiArrowDownSLine className="w-3.5 h-3.5" />
            ) : (
              <RiArrowRightSLine className="w-3.5 h-3.5" />
            )}
            Research Threads
          </button>

          {expandedSections.research && (
            <div className="px-2 space-y-0.5">
              <button
                onClick={() => {
                  setActiveView('research');
                  setSelectedThreadId('new');
                }}
                className="w-full flex items-center gap-2 px-3 py-1.5 text-xs text-muted-foreground hover:text-muted-foreground hover:bg-accent/40 rounded-md transition-colors"
              >
                <RiAddLine className="w-3.5 h-3.5" />
                New Research
              </button>
              {researchThreads.map((thread) => (
                <button
                  key={thread.id}
                  onClick={() => {
                    setActiveView('research');
                    setSelectedThreadId(thread.id);
                  }}
                  className={`w-full flex items-start gap-2 px-3 py-2 rounded-lg transition-colors text-left ${
                    selectedThreadId === thread.id && activeView === 'research'
                      ? 'bg-accent text-foreground border-l-2 border-green-600 dark:border-green-400'
                      : 'hover:bg-accent/40 border-l-2 border-transparent text-muted-foreground'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">{getAssayIcon(thread.assayType)}</div>
                  <div className="flex-1 min-w-0">
                    <div className={cn("truncate text-xs leading-relaxed", selectedThreadId === thread.id && activeView === 'research' ? "text-foreground" : "text-muted-foreground")}>{thread.title}</div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <Badge
                        variant="outline"
                        className={cn(
                          thread.status === 'active' && 'border-green-600/30 text-green-600 dark:border-green-400/30 dark:text-green-400',
                          thread.status === 'completed' && 'border-sky-600/30 text-sky-600 dark:border-sky-400/30 dark:text-sky-400',
                          thread.status !== 'active' && thread.status !== 'completed' && 'text-muted-foreground'
                        )}
                      >
                        {thread.status}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground/60">{thread.lastUpdated}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="mt-2">
          <button
            onClick={() => toggleSection('projects')}
            className="w-full flex items-center gap-1 px-3 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider hover:text-muted-foreground"
          >
            {expandedSections.projects ? (
              <RiArrowDownSLine className="w-3.5 h-3.5" />
            ) : (
              <RiArrowRightSLine className="w-3.5 h-3.5" />
            )}
            Projects
          </button>

          {expandedSections.projects && (
            <div className="px-2 space-y-0.5">
              {projects.slice(0, 3).map((project) => (
                <button
                  key={project.id}
                  onClick={() => {
                    setActiveView('projects');
                    setSelectedProjectId(project.id);
                  }}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-left ${
                    selectedProjectId === project.id && activeView === 'projects'
                      ? 'bg-accent border-l-2 border-primary'
                      : 'hover:bg-accent/40 border-l-2 border-transparent'
                  }`}
                >
                  <RiFolderLine className="w-3.5 h-3.5 text-primary shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="text-muted-foreground truncate text-xs">{project.name}</div>
                    <div className="text-[10px] text-muted-foreground/60">{project.assayType}</div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <Separator />

      <div className="p-2 space-y-0.5">
        <button
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-muted-foreground hover:bg-accent/60 hover:text-foreground rounded-lg transition-colors text-left text-sm"
        >
          {resolvedTheme === 'dark' ? <RiSunLine className="w-4 h-4" /> : <RiMoonLine className="w-4 h-4" />}
          {resolvedTheme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
        <button className="w-full flex items-center gap-2.5 px-3 py-2 text-muted-foreground hover:bg-accent/60 hover:text-foreground rounded-lg transition-colors text-left text-sm">
          <RiTeamLine className="w-4 h-4" />
          Members
        </button>
        <button className="w-full flex items-center gap-2.5 px-3 py-2 text-muted-foreground hover:bg-accent/60 hover:text-foreground rounded-lg transition-colors text-left text-sm">
          <RiSettings3Line className="w-4 h-4" />
          Settings
        </button>
      </div>
    </div>
  );
}
