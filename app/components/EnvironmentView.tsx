'use client';

import { useState } from 'react';
import {
  RiSearchLine,
  RiAddLine,
  RiBox3Line,
  RiSettings3Line,
  RiPlayLine,
  RiDeleteBinLine,
  RiExternalLinkLine,
} from '@remixicon/react';

const environments = [
  {
    id: 'env-1',
    name: 'Python 3.11 (default)',
    status: 'active',
    kernel: 'python3',
    packages: 142,
    python: '3.11.6',
    r: 'N/A',
  },
  {
    id: 'env-2',
    name: 'Scanpy + Scvi-tools',
    status: 'available',
    kernel: 'python3',
    packages: 198,
    python: '3.10.12',
    r: 'N/A',
  },
  {
    id: 'env-3',
    name: 'R 4.3 + Seurat',
    status: 'available',
    kernel: 'ir',
    packages: 312,
    python: 'N/A',
    r: '4.3.1',
  },
  {
    id: 'env-4',
    name: 'Spatial - Squidpy',
    status: 'available',
    kernel: 'python3',
    packages: 234,
    python: '3.10.12',
    r: 'N/A',
  },
];

const packages = [
  { name: 'scanpy', version: '1.9.6', channel: 'conda-forge' },
  { name: 'numpy', version: '1.24.3', channel: 'conda-forge' },
  { name: 'pandas', version: '2.0.3', channel: 'conda-forge' },
  { name: 'matplotlib', version: '3.7.2', channel: 'conda-forge' },
  { name: 'scikit-learn', version: '1.3.0', channel: 'conda-forge' },
  { name: 'anndata', version: '0.9.2', channel: 'conda-forge' },
  { name: 'scipy', version: '1.11.1', channel: 'conda-forge' },
  { name: 'umap-learn', version: '0.5.3', channel: 'conda-forge' },
];

export default function EnvironmentView() {
  const [selectedEnv, setSelectedEnv] = useState(environments[0]);
  const [pkgSearch, setPkgSearch] = useState('');

  const filteredPackages = packages.filter((p) =>
    p.name.toLowerCase().includes(pkgSearch.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Environments</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Manage runtime environments for notebooks and apps</p>
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-72 border-r border-border p-3 overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider">All environments</span>
            <button className="p-1 text-muted-foreground hover:text-muted-foreground">
              <RiAddLine className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="space-y-1">
            {environments.map((env) => (
              <button
                key={env.id}
                onClick={() => setSelectedEnv(env)}
                className={`w-full text-left p-3 rounded-lg transition-colors border ${
                  selectedEnv.id === env.id
                    ? 'bg-accent border-border'
                    : 'bg-transparent border-transparent hover:bg-accent/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">{env.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      env.status === 'active'
                        ? 'bg-green-600/10 dark:bg-green-500/10 text-green-600 dark:text-green-400'
                        : 'bg-accent text-muted-foreground'
                    }`}
                  >
                    {env.status}
                  </span>
                </div>
                <div className="text-[10px] text-muted-foreground/60 mt-1">
                  {env.packages} packages &middot; {env.python !== 'N/A' ? `Python ${env.python}` : `R ${env.r}`}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">{selectedEnv.name}</h3>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-[10px] text-muted-foreground">Kernel: {selectedEnv.kernel}</span>
                <span className="text-[10px] text-muted-foreground">Python: {selectedEnv.python}</span>
                <span className="text-[10px] text-muted-foreground">R: {selectedEnv.r}</span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground bg-muted border border-border rounded-lg hover:bg-accent transition-colors">
                <RiExternalLinkLine className="w-3 h-3" />
                Open in terminal
              </button>
              <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground bg-muted border border-border rounded-lg hover:bg-accent transition-colors">
                <RiSettings3Line className="w-3 h-3" />
                Edit
              </button>
            </div>
          </div>

          <div className="relative mb-3">
            <RiSearchLine className="w-3.5 h-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search packages..."
              value={pkgSearch}
              onChange={(e) => setPkgSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-muted border border-border rounded-lg text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-1 focus:ring-ring"
            />
          </div>

          <div className="border border-border rounded-lg overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="px-4 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Package</th>
                  <th className="px-4 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Version</th>
                  <th className="px-4 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Channel</th>
                  <th className="px-4 py-2 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPackages.map((pkg) => (
                  <tr key={pkg.name} className="hover:bg-muted/60 transition-colors">
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <RiBox3Line className="w-3.5 h-3.5 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">{pkg.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-xs text-muted-foreground">{pkg.version}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-[10px] px-2 py-0.5 bg-accent text-muted-foreground rounded-full">{pkg.channel}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <button className="p-1 text-muted-foreground/60 hover:text-destructive">
                        <RiDeleteBinLine className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
