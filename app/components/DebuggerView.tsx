'use client';

import { useState } from 'react';
import {
  RiPlayLine,
  RiPauseLine,
  RiStopLine,
  RiSkipForwardLine,
  RiCornerDownRightLine,
  RiCornerUpLeftLine,
  RiArrowRightSLine,
  RiCodeLine,
  RiStackLine,
} from '@remixicon/react';

const variables = [
  { name: 'adata', type: 'AnnData', value: '(12847, 33694)', children: [] },
  { name: 'sc', type: 'module', value: '<module scanpy>', children: [] },
  { name: 'highly_variable_genes', type: 'DataFrame', value: '(33694, 7)', children: [] },
  { name: 'df', type: 'DataFrame', value: '(1247, 8)', children: [] },
];

const callStack = [
  { frame: '<module>', line: 12, file: 'melanoma_analysis.ipynb' },
  { frame: 'sc.tl.leiden', line: 1, file: 'scanpy/tools/_leiden.py' },
];

const breakpoints = [
  { cell: 2, line: 4, active: true },
  { cell: 3, line: 2, active: false },
];

export default function DebuggerView() {
  const [isDebugging, setIsDebugging] = useState(false);
  const [expandedVars, setExpandedVars] = useState<string[]>([]);

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="px-6 py-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Debugger</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Inspect code execution and variables</p>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 border-r border-border p-3 overflow-y-auto">
          <div className="flex items-center gap-1 p-2 bg-muted border border-border rounded-lg mb-3">
            <button
              onClick={() => setIsDebugging(!isDebugging)}
              className={`p-1.5 rounded transition-colors ${
                isDebugging ? 'bg-amber-600/10 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400' : 'hover:bg-accent text-muted-foreground'
              }`}
            >
              {isDebugging ? <RiPauseLine className="w-3.5 h-3.5" /> : <RiPlayLine className="w-3.5 h-3.5" />}
            </button>
            <button className="p-1.5 hover:bg-accent text-muted-foreground rounded transition-colors">
              <RiSkipForwardLine className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 hover:bg-accent text-muted-foreground rounded transition-colors">
              <RiCornerDownRightLine className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 hover:bg-accent text-muted-foreground rounded transition-colors">
              <RiCornerUpLeftLine className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 hover:bg-accent text-destructive rounded transition-colors ml-auto">
              <RiStopLine className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="mb-3">
            <div className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider mb-2 flex items-center gap-1">
              <RiStackLine className="w-3 h-3" />
              Call Stack
            </div>
            <div className="space-y-1">
              {callStack.map((frame, i) => (
                <div
                  key={i}
                  className={`p-2 rounded-lg text-xs ${
                    i === 0 ? 'bg-accent border border-border' : 'bg-transparent'
                  }`}
                >
                  <div className="text-muted-foreground">{frame.frame}</div>
                  <div className="text-[10px] text-muted-foreground/60">
                    {frame.file}:{frame.line}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider mb-2">
              Breakpoints
            </div>
            <div className="space-y-1">
              {breakpoints.map((bp, i) => (
                <div key={i} className="flex items-center gap-2 p-2">
                  <div
                    className={`w-2.5 h-2.5 rounded-full ${
                      bp.active ? 'bg-destructive' : 'bg-muted-foreground/40'
                    }`}
                  />
                  <span className="text-xs text-muted-foreground">
                    Cell {bp.cell}, Line {bp.line}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">
          <div className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider mb-3 flex items-center gap-1">
            <RiCodeLine className="w-3 h-3" />
            Variables
          </div>
          <div className="space-y-1">
            {variables.map((v) => (
              <div key={v.name} className="p-2 hover:bg-muted/60 rounded-lg">
                <div className="flex items-center gap-2">
                  <RiArrowRightSLine className="w-3 h-3 text-muted-foreground/60" />
                  <span className="text-xs font-medium text-sky-600 dark:text-sky-400">{v.name}</span>
                  <span className="text-[10px] text-muted-foreground">{v.type}</span>
                  <span className="text-[10px] text-muted-foreground ml-auto">{v.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
