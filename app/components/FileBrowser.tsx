'use client';

import { useState } from 'react';
import {
  RiFolderLine,
  RiFileTextLine,
  RiMoreFill,
  RiUpload2Line,
  RiAddLine,
  RiSearchLine,
  RiHome5Line,
  RiDatabase2Line,
  RiCloudLine,
  RiArrowRightSLine,
  RiFolderOpenLine,
  RiDownloadLine,
  RiDeleteBinLine,
  RiFileCopyLine,
} from '@remixicon/react';
import { fileItems, type FileItem } from '../data/mockData';

type SourceType = 'Home' | 'Core' | 'Cloud storage';

export default function FileBrowser() {
  const [currentSource, setCurrentSource] = useState<SourceType>('Home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const sources: { id: SourceType; icon: typeof RiHome5Line; label: string }[] = [
    { id: 'Home', icon: RiHome5Line, label: 'Home' },
    { id: 'Core', icon: RiDatabase2Line, label: 'Core' },
    { id: 'Cloud storage', icon: RiCloudLine, label: 'Cloud storage' },
  ];

  const filteredItems = fileItems.filter(
    (item) =>
      item.source === currentSource &&
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleSelection = (id: string) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">File Browser</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Browse, upload, and organize files</p>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:bg-accent rounded-lg transition-colors">
              <RiUpload2Line className="w-4 h-4" />
              Upload
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:bg-accent rounded-lg transition-colors">
              <RiAddLine className="w-4 h-4" />
              New folder
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <div className="relative flex-1">
            <RiSearchLine className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-48 border-r border-border p-3 space-y-1">
          <div className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider mb-2 px-2">
            Storage
          </div>
          {sources.map((source) => (
            <button
              key={source.id}
              onClick={() => setCurrentSource(source.id)}
              className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-sm transition-colors ${
                currentSource === source.id
                  ? 'bg-accent text-foreground'
                  : 'text-muted-foreground hover:bg-accent/40 hover:text-muted-foreground'
              }`}
            >
              <source.icon className="w-4 h-4" />
              {source.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-4">
            <span className="text-muted-foreground">{currentSource}</span>
            <RiArrowRightSLine className="w-3 h-3" />
            <span>All files</span>
          </div>

          <div className="grid grid-cols-[auto_1fr_120px_120px_40px] gap-3 px-3 py-2 text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider border-b border-border">
            <div className="w-4"></div>
            <div>Name</div>
            <div>Size</div>
            <div>Modified</div>
            <div></div>
          </div>

          <div className="space-y-0.5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className={`grid grid-cols-[auto_1fr_120px_120px_40px] gap-3 px-3 py-2.5 rounded-lg items-center transition-colors ${
                  selectedItems.includes(item.id)
                    ? 'bg-accent/60 border border-border'
                    : 'hover:bg-accent/40 border border-transparent'
                }`}
              >
                <button
                  onClick={() => toggleSelection(item.id)}
                  className={`w-4 h-4 rounded border transition-colors ${
                    selectedItems.includes(item.id)
                      ? 'bg-green-600 border-green-600 dark:bg-green-500 dark:border-green-500'
                      : 'border-border hover:border-muted-foreground'
                  }`}
                >
                  {selectedItems.includes(item.id) && (
                    <svg className="w-3 h-3 text-primary-foreground mx-auto" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3}>
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </button>
                <div className="flex items-center gap-2 min-w-0">
                  {item.type === 'folder' ? (
                    <RiFolderOpenLine className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  ) : (
                    <RiFileTextLine className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
                  )}
                  <span className="text-sm text-muted-foreground truncate">{item.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{item.size || '--'}</span>
                <span className="text-xs text-muted-foreground">{item.modified}</span>
                <button className="p-1 text-muted-foreground/60 hover:text-muted-foreground">
                  <RiMoreFill className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12">
              <RiFolderLine className="w-8 h-8 text-muted-foreground/60 mb-2" />
              <p className="text-xs text-muted-foreground/60">No files found in this location</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
