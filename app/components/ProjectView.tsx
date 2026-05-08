'use client';

import { useState } from 'react';
import {
  RiFolderOpenLine,
  RiTeamLine,
  RiFileTextLine,
  RiBookOpenLine,
  RiMoreFill,
  RiSearchLine,
  RiAddLine,
  RiTimeLine,
  RiFlaskLine,
  RiMicroscopeLine,
  RiPulseLine,
  RiGlobeLine,
} from '@remixicon/react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { projects, type Project } from '../data/mockData';

interface ProjectViewProps {
  selectedProjectId: string | null;
  setSelectedProjectId: (id: string | null) => void;
  onOpenThread: (threadId: string) => void;
  onOpenNotebook: () => void;
}

export default function ProjectView({ selectedProjectId, setSelectedProjectId, onOpenThread, onOpenNotebook }: ProjectViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredProjects = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const getAssayIcon = (type: string) => {
    switch (type) {
      case 'scRNA-seq':
        return <RiMicroscopeLine className="w-4 h-4 text-sky-600 dark:text-sky-400" />;
      case 'Bulk RNA-seq':
        return <RiPulseLine className="w-4 h-4 text-amber-600 dark:text-amber-400" />;
      case 'Spatial transcriptomics':
        return <RiGlobeLine className="w-4 h-4 text-violet-600 dark:text-violet-400" />;
      default:
        return <RiFlaskLine className="w-4 h-4 text-green-600 dark:text-green-400" />;
    }
  };

  if (selectedProject) {
    return (
      <div className="flex flex-col h-full bg-background">
        <div className="px-6 py-4 border-b border-border">
          <button
            onClick={() => setSelectedProjectId(null)}
            className="text-xs text-muted-foreground hover:text-muted-foreground mb-2 flex items-center gap-1"
          >
            &larr; Back to projects
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-600/20 flex items-center justify-center border border-blue-500/20">
              <RiFolderOpenLine className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-foreground">{selectedProject.name}</h2>
              <p className="text-xs text-muted-foreground">{selectedProject.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <RiTeamLine className="w-3.5 h-3.5" />
              {selectedProject.members} members
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <RiFileTextLine className="w-3.5 h-3.5" />
              {selectedProject.files} files
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <RiBookOpenLine className="w-3.5 h-3.5" />
              {selectedProject.notebooks} notebooks
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <RiTimeLine className="w-3.5 h-3.5" />
              {selectedProject.lastUpdated}
            </div>
          </div>
        </div>

        <div className="flex-1 p-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2 space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground">Notebooks</h3>
              <div className="grid grid-cols-2 gap-3">
                {Array.from({ length: selectedProject.notebooks }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => onOpenNotebook()}
                    className="p-4 bg-muted border border-border rounded-xl hover:border-ring transition-colors text-left"
                  >
                    <RiBookOpenLine className="w-5 h-5 text-amber-600 dark:text-amber-400 mb-2" />
                    <div className="text-sm font-medium text-muted-foreground">Analysis {i + 1}</div>
                    <div className="text-xs text-muted-foreground mt-1">Last run 2 hours ago</div>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-muted-foreground">Recent Activity</h3>
              <div className="space-y-2">
                {[
                  { action: 'Notebook executed', detail: 'deg_analysis.ipynb', time: '2h ago' },
                  { action: 'File uploaded', detail: 'melanoma_scRNAseq.h5ad', time: '5h ago' },
                  { action: 'Member added', detail: 'Dr. Sarah Chen', time: '1d ago' },
                  { action: 'Environment updated', detail: 'Python 3.11', time: '2d ago' },
                ].map((activity, i) => (
                  <div key={i} className="p-2.5 bg-muted border border-border rounded-lg">
                    <div className="text-xs text-muted-foreground">{activity.action}</div>
                    <div className="text-[10px] text-muted-foreground">{activity.detail}</div>
                    <div className="text-[10px] text-muted-foreground mt-1">{activity.time}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Projects</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Organize and manage your research projects</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-green-600 hover:bg-green-700 text-primary-foreground dark:bg-green-500 rounded-lg transition-colors"
          >
            <RiAddLine className="w-3.5 h-3.5" />
            New Project
          </button>
        </div>
        <div className="mt-3">
          <div className="relative">
            <RiSearchLine className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-4">
          {filteredProjects.map((project) => (
            <button
              key={project.id}
              onClick={() => setSelectedProjectId(project.id)}
              className="p-5 bg-muted border border-border rounded-xl hover:border-ring transition-colors text-left group"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-600/20 flex items-center justify-center border border-blue-500/20">
                  {getAssayIcon(project.assayType)}
                </div>
                <button className="p-1 text-muted-foreground hover:text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                  <RiMoreFill className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-sm font-semibold text-foreground mt-3">{project.name}</h3>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{project.description}</p>
              <div className="flex items-center gap-3 mt-4">
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <RiTeamLine className="w-3 h-3" />
                  {project.members}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <RiFileTextLine className="w-3 h-3" />
                  {project.files}
                </span>
                <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  <RiBookOpenLine className="w-3 h-3" />
                  {project.notebooks}
                </span>
                <span className="text-[10px] text-muted-foreground ml-auto">{project.lastUpdated}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Project</DialogTitle>
            <DialogDescription>Create a new research project</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="project-name" className="text-xs text-muted-foreground">Project name</Label>
              <Input id="project-name" placeholder="Enter project name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-description" className="text-xs text-muted-foreground">Description</Label>
              <Textarea id="project-description" placeholder="Enter description" rows={3} />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowCreateModal(false)}>Cancel</Button>
            <Button onClick={() => setShowCreateModal(false)}>Create</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
