'use client';

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatArea from './components/ChatArea';
import ResearchPanel from './components/ResearchPanel';
import JupyterNotebook from './components/JupyterNotebook';
import AIAssistantPanel from './components/AIAssistantPanel';
import ProjectView from './components/ProjectView';
import FileBrowser from './components/FileBrowser';
import CatalogView from './components/CatalogView';
import EnvironmentView from './components/EnvironmentView';
import DebuggerView from './components/DebuggerView';
import TOCView from './components/TOCView';

type ViewType = 'research' | 'projects' | 'notebook' | 'files' | 'catalogs' | 'environments' | 'debugger' | 'toc';

export default function Home() {
  const [activeView, setActiveView] = useState<ViewType>('research');
  const [selectedThreadId, setSelectedThreadId] = useState('rt-1');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [currentWorkspace, setCurrentWorkspace] = useState('ws-2');
  const [showAIAssistant, setShowAIAssistant] = useState(true);

  const handleOpenThread = (threadId: string) => {
    setActiveView('research');
    setSelectedThreadId(threadId);
  };

  const handleOpenNotebook = () => {
    setActiveView('notebook');
  };

  const handleBackToResearch = () => {
    setActiveView('research');
  };

  const handleCellAction = (action: string, cellId: string) => {
    console.log('Cell action:', action, cellId);
  };

  const renderMainContent = () => {
    switch (activeView) {
      case 'research':
        return (
          <>
            <ChatArea selectedThreadId={selectedThreadId} onOpenNotebook={handleOpenNotebook} />
            <ResearchPanel selectedThreadId={selectedThreadId} />
          </>
        );
      case 'projects':
        return (
          <ProjectView
            selectedProjectId={selectedProjectId}
            setSelectedProjectId={setSelectedProjectId}
            onOpenThread={handleOpenThread}
            onOpenNotebook={handleOpenNotebook}
          />
        );
      case 'notebook':
        return (
          <>
            <div className="flex-1 flex flex-col min-w-0">
              <JupyterNotebook
                onCellAction={handleCellAction}
                onBack={handleBackToResearch}
                selectedThreadId={selectedThreadId}
              />
            </div>
            {showAIAssistant && (
              <AIAssistantPanel
                selectedThreadId={selectedThreadId}
                onActionClick={(action) => console.log('AI action:', action)}
                onClose={() => setShowAIAssistant(false)}
              />
            )}
          </>
        );
      case 'files':
        return <FileBrowser />;
      case 'catalogs':
        return <CatalogView />;
      case 'environments':
        return <EnvironmentView />;
      case 'debugger':
        return <DebuggerView />;
      case 'toc':
        return <TOCView />;
      default:
        return null;
    }
  };

  return (
    <div className="h-screen w-screen bg-background flex overflow-hidden text-foreground relative">
      <Sidebar
        activeView={activeView}
        setActiveView={setActiveView}
        selectedThreadId={selectedThreadId}
        setSelectedThreadId={(id) => {
          setSelectedThreadId(id);
          setActiveView('research');
        }}
        selectedProjectId={selectedProjectId}
        setSelectedProjectId={setSelectedProjectId}
        currentWorkspace={currentWorkspace}
        setCurrentWorkspace={setCurrentWorkspace}
      />
      <div className="flex-1 flex min-w-0">
        {renderMainContent()}
      </div>
    </div>
  );
}
