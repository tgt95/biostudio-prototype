'use client';

import { useState } from 'react';
import {
  RiDatabase2Line,
  RiSearchLine,
  RiMoreFill,
  RiEqualizerLine,
} from '@remixicon/react';
import { catalogItems } from '../data/mockData';

export default function CatalogView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false);

  const filteredItems = catalogItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.labels.some((l) => l.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesSource = sourceFilter === 'all' || item.source === sourceFilter;
    return matchesSearch && matchesSource;
  });

  const allLabels = Array.from(new Set(catalogItems.flatMap((item) => item.labels)));

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-foreground">Catalogs</h2>
            <p className="text-xs text-muted-foreground mt-0.5">Find and manage labeled data files</p>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-3">
          <div className="relative flex-1">
            <RiSearchLine className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by name or label..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-3 py-2 bg-muted border border-border rounded-lg text-sm text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="all">All sources</option>
            <option value="Home">Home</option>
            <option value="Core">Core</option>
            <option value="Cloud storage">Cloud storage</option>
          </select>
          <button
            onClick={() => setShowAdvancedFilter(!showAdvancedFilter)}
            className={`p-2 rounded-lg border transition-colors ${
              showAdvancedFilter
                ? 'bg-accent border-border text-muted-foreground'
                : 'bg-muted border-border text-muted-foreground hover:bg-accent/80 hover:text-foreground'
            }`}
          >
            <RiEqualizerLine className="w-4 h-4" />
          </button>
        </div>

        {showAdvancedFilter && (
          <div className="mt-3 p-3 bg-muted border border-border rounded-lg">
            <div className="text-xs font-medium text-muted-foreground mb-2">Filter by labels</div>
            <div className="flex flex-wrap gap-1.5">
              {allLabels.map((label) => (
                <button
                  key={label}
                  className="text-[10px] px-2 py-1 bg-accent text-muted-foreground rounded-full hover:bg-accent hover:text-muted-foreground transition-colors border border-border"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="border border-border rounded-lg overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Name</th>
                <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Type</th>
                <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Size</th>
                <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Labels</th>
                <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Source</th>
                <th className="px-4 py-2.5 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Created</th>
                <th className="px-4 py-2.5 w-10"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredItems.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-muted/60 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <RiDatabase2Line className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />
                      <span className="text-sm text-muted-foreground">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{item.type}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{item.size}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {item.labels.map((label) => (
                        <span
                          key={label}
                          className="text-[10px] px-1.5 py-0.5 bg-accent text-muted-foreground rounded-full border border-border"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        item.source === 'Home'
                          ? 'bg-sky-600/10 dark:bg-sky-500/10 text-sky-600 dark:text-sky-400'
                          : item.source === 'Core'
                          ? 'bg-amber-600/10 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400'
                          : 'bg-violet-600/10 dark:bg-violet-500/10 text-violet-600 dark:text-violet-400'
                      }`}
                    >
                      {item.source}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-xs text-muted-foreground">{item.created}</span>
                  </td>
                  <td className="px-4 py-3">
                    <button className="p-1 text-muted-foreground/60 hover:text-muted-foreground">
                      <RiMoreFill className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12">
            <RiDatabase2Line className="w-8 h-8 text-muted-foreground/60 mb-2" />
            <p className="text-xs text-muted-foreground/60">No catalog items found</p>
          </div>
        )}
      </div>
    </div>
  );
}
