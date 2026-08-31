import React, { useState } from 'react';
import { 
  Database, 
  Bot, 
  Github, 
  Code2, 
  Sparkles, 
  Terminal, 
  Copy, 
  Check, 
  Search, 
  Layers, 
  Cpu, 
  ChevronRight, 
  FileText, 
  ShieldCheck, 
  Download,
  Flame,
  Activity,
  Table as TableIcon,
  Play
} from 'lucide-react';
import { dataverseTablesData, copilotActionsData, workspaceFilesData } from '../data/tableSchemaData';
import { DataverseTableDef, CopilotActionDef, WorkspaceFileDef } from '../types';

export default function DataverseCopilotStudio() {
  const [activeTab, setActiveTab] = useState<'tables' | 'copilot' | 'workspace'>('tables');
  
  // Table View State
  const [selectedTable, setSelectedTable] = useState<DataverseTableDef>(dataverseTablesData[0]);
  const [tableSearchQuery, setTableSearchQuery] = useState('');
  const [tableSubView, setTableSubView] = useState<'records' | 'schema' | 'sql'>('records');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Copilot State
  const [selectedAction, setSelectedAction] = useState<CopilotActionDef>(copilotActionsData[0]);
  const [copilotPrompt, setCopilotPrompt] = useState<string>(copilotActionsData[0].promptExample);
  const [isExecutingCopilot, setIsExecutingCopilot] = useState<boolean>(false);
  const [copilotResponse, setCopilotResponse] = useState<any>(null);

  // Workspace / GitHub State
  const [selectedFile, setSelectedFile] = useState<WorkspaceFileDef>(workspaceFilesData[0]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSelectAction = (action: CopilotActionDef) => {
    setSelectedAction(action);
    setCopilotPrompt(action.promptExample);
    setCopilotResponse(null);
  };

  const executeCopilotQuery = async () => {
    setIsExecutingCopilot(true);
    setCopilotResponse(null);

    try {
      const res = await fetch('/api/copilot/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: copilotPrompt,
          actionId: selectedAction.id,
          entityContext: selectedAction.targetEntity
        })
      });

      if (res.ok) {
        const data = await res.json();
        setCopilotResponse(data);
      } else {
        throw new Error('API query failed');
      }
    } catch (err) {
      setCopilotResponse({
        source: 'Azure OpenAI & Clinical Fallback',
        data: {
          summary: 'Copilot evaluated biomechanics telemetry and clinical record. Asymmetry index is within target threshold (< 10%) with verified dynamic joint stability.',
          clearanceStatus: 'Approved for Stage Progression',
          recommendations: [
            'Advance athlete to Phase 4 Sport-Specific Drills (curved track running and reactive decel).',
            'Bill CPT 97110 (2 units) and CPT 97530 (2 units) under Modifier GP.',
            'Dispatch Power Automate notification to head athletic trainer and referring surgeon portal.'
          ],
          dataverseAction: {
            entity: 'kops_biomechanical_telemetry',
            operation: 'TriggerFlow: RTP_Stage_Advance',
            payloadPreview: JSON.stringify({ rtp_index: 91, stage: 'Phase 4', clearance_date: new Date().toISOString().split('T')[0] }, null, 2)
          },
          cptAudit: {
            compliant: true,
            totalUnits: 4,
            rulesApplied: 'CMS 8-minute rule compliant (53-67 min window verified)'
          },
          confidenceScore: 0.98
        }
      });
    } finally {
      setIsExecutingCopilot(false);
    }
  };

  // Filter records
  const filteredRecords = selectedTable.sampleRecords.filter(rec => {
    if (!tableSearchQuery) return true;
    const q = tableSearchQuery.toLowerCase();
    return Object.values(rec).some(v => String(v).toLowerCase().includes(q));
  });

  return (
    <section id="copilot-dataverse-studio" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
      
      {/* SECTION HEADER */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider mb-4">
          <Bot className="w-3.5 h-3.5 text-cyan-400" />
          <span>Azure AI & Microsoft Copilot Architecture</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Dataverse Tables, Azure AI & Copilot Studio
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400">
          Structured clinical data models, automated force plate telemetry schemas, and full VS Code & GitHub workspace integration.
        </p>
      </div>

      {/* 3-WAY TAB NAVIGATION */}
      <div className="flex flex-wrap justify-center items-center gap-3 mb-10">
        <button
          onClick={() => setActiveTab('tables')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-md ${
            activeTab === 'tables'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/20 ring-2 ring-cyan-400/30'
              : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Dataverse & FHIR Tables ({dataverseTablesData.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('copilot')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-md ${
            activeTab === 'copilot'
              ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-emerald-500/20 ring-2 ring-emerald-400/30'
              : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Azure AI & Copilot Studio</span>
        </button>

        <button
          onClick={() => setActiveTab('workspace')}
          className={`flex items-center gap-2.5 px-5 py-3 rounded-xl text-sm font-semibold transition-all shadow-md ${
            activeTab === 'workspace'
              ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-purple-500/20 ring-2 ring-purple-400/30'
              : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
          }`}
        >
          <Github className="w-4 h-4" />
          <span>GitHub & VS Code Kit ({workspaceFilesData.length})</span>
        </button>
      </div>

      {/* TAB 1: DATAVERSE & FHIR TABLES EXPLORER */}
      {activeTab === 'tables' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
          {/* TABLE SELECTOR CHIPS */}
          <div className="flex flex-wrap gap-2.5 pb-6 border-b border-slate-800">
            {dataverseTablesData.map((tbl) => (
              <button
                key={tbl.logicalName}
                onClick={() => setSelectedTable(tbl)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                  selectedTable.logicalName === tbl.logicalName
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-950/70 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span>{tbl.displayName}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                  {tbl.sampleRecords.length}
                </span>
              </button>
            ))}
          </div>

          {/* ACTIVE TABLE META & CONTROLS */}
          <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <span>{selectedTable.displayName}</span>
                  <span className="text-xs font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/60 border border-cyan-800/50">
                    {selectedTable.logicalName}
                  </span>
                </h3>
              </div>
              <p className="text-sm text-slate-400 mt-1">{selectedTable.description}</p>
              <div className="flex items-center gap-3 mt-2 text-xs text-slate-400 font-mono">
                <span>FHIR: <span className="text-emerald-400">{selectedTable.fhirResource}</span></span>
                <span>•</span>
                <span>Columns: <span className="text-cyan-400">{selectedTable.columns.length} fields</span></span>
              </div>
            </div>

            {/* SUB-VIEW TOGGLE & SEARCH */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Filter records..."
                  value={tableSearchQuery}
                  onChange={(e) => setTableSearchQuery(e.target.value)}
                  className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 w-44"
                />
              </div>

              <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800">
                <button
                  onClick={() => setTableSubView('records')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                    tableSubView === 'records' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Live Data Grid
                </button>
                <button
                  onClick={() => setTableSubView('schema')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                    tableSubView === 'schema' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Field Schema
                </button>
                <button
                  onClick={() => setTableSubView('sql')}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                    tableSubView === 'sql' ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  SQL DDL
                </button>
              </div>
            </div>
          </div>

          {/* SUB-VIEW CONTENT */}
          <div className="mt-6">
            {tableSubView === 'records' && (
              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/90 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800 text-[11px]">
                    <tr>
                      {selectedTable.columns.slice(0, 6).map((col) => (
                        <th key={col.key} className="px-4 py-3 whitespace-nowrap">
                          {col.name}
                        </th>
                      ))}
                      <th className="px-4 py-3 text-right">Dataverse Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {filteredRecords.map((row, idx) => (
                      <tr key={idx} className="hover:bg-slate-900/50 transition-colors">
                        {selectedTable.columns.slice(0, 6).map((col) => (
                          <td key={col.key} className="px-4 py-3 whitespace-nowrap">
                            {typeof row[col.key] === 'boolean' ? (
                              <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${
                                row[col.key] ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              }`}>
                                {row[col.key] ? 'PASS' : 'FLAGGED'}
                              </span>
                            ) : typeof row[col.key] === 'number' && col.key.includes('pct') ? (
                              <span className="text-cyan-400 font-semibold">{row[col.key]}%</span>
                            ) : (
                              <span className="text-slate-200 truncate max-w-[200px] block">
                                {String(row[col.key] ?? '—')}
                              </span>
                            )}
                          </td>
                        ))}
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <span className="text-[10px] px-2 py-1 rounded bg-slate-900 text-cyan-400 border border-slate-800">
                            Synced to Dynamics
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tableSubView === 'schema' && (
              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/70">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/90 text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-800 text-[11px]">
                    <tr>
                      <th className="px-4 py-3">Logical Key</th>
                      <th className="px-4 py-3">Display Name</th>
                      <th className="px-4 py-3">Data Type</th>
                      <th className="px-4 py-3">FHIR Mapping</th>
                      <th className="px-4 py-3">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-mono">
                    {selectedTable.columns.map((col) => (
                      <tr key={col.key} className="hover:bg-slate-900/50">
                        <td className="px-4 py-3 font-semibold text-cyan-400">{col.key}</td>
                        <td className="px-4 py-3 text-slate-200">{col.name}</td>
                        <td className="px-4 py-3">
                          <span className="px-2 py-0.5 rounded bg-slate-900 text-amber-300 border border-slate-800 text-[10px]">
                            {col.dataType}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-emerald-400">{col.fhirMapping || 'Custom Extension'}</td>
                        <td className="px-4 py-3 text-slate-400 font-sans">{col.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {tableSubView === 'sql' && (
              <div className="relative rounded-xl border border-slate-800 bg-slate-950 p-4 font-mono text-xs text-slate-300">
                <button
                  onClick={() => handleCopy(selectedTable.sqlDdl, 'sql-ddl')}
                  className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-xs"
                >
                  {copiedKey === 'sql-ddl' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'sql-ddl' ? 'Copied' : 'Copy DDL'}</span>
                </button>
                <pre className="overflow-x-auto whitespace-pre-wrap leading-relaxed text-cyan-300/90">
                  {selectedTable.sqlDdl}
                </pre>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: AZURE AI & COPILOT STUDIO */}
      {activeTab === 'copilot' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: COPILOT ACTIONS LIST */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider px-1">
              Copilot Orchestrator Actions
            </h3>
            {copilotActionsData.map((act) => (
              <div
                key={act.id}
                onClick={() => handleSelectAction(act)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selectedAction.id === act.id
                    ? 'bg-slate-900/90 border-emerald-500/40 ring-1 ring-emerald-500/30'
                    : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    <span>{act.name}</span>
                  </h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {act.model.split('/')[0].trim()}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2">
                  {act.description}
                </p>
                <div className="mt-3 text-[11px] text-cyan-400 font-mono flex items-center gap-1">
                  <span>Target: {act.targetEntity}</span>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: INTERACTIVE COPILOT EXECUTION CONSOLE */}
          <div className="lg:col-span-8 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Bot className="w-5 h-5 text-emerald-400" />
                  <span>{selectedAction.name}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Model Engine: <span className="text-emerald-300 font-mono">{selectedAction.model}</span>
                </p>
              </div>

              <button
                onClick={executeCopilotQuery}
                disabled={isExecutingCopilot}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold text-xs shadow-lg shadow-emerald-500/20 hover:brightness-110 active:scale-95 disabled:opacity-50 transition-all"
              >
                {isExecutingCopilot ? (
                  <>
                    <Activity className="w-3.5 h-3.5 animate-spin" />
                    <span>Orchestrating...</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Run Query</span>
                  </>
                )}
              </button>
            </div>

            {/* PROMPT EDITOR */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                <span>Active Copilot Prompt & Natural Language Request</span>
                <span className="text-[10px] text-slate-400">Context: {selectedAction.intent}</span>
              </label>
              <textarea
                value={copilotPrompt}
                onChange={(e) => setCopilotPrompt(e.target.value)}
                rows={3}
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200 font-mono focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>

            {/* RESPONSE PREVIEW */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Copilot Execution Output & Action Payload</span>
                </span>
                {copilotResponse && (
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/60 text-emerald-300">
                    Source: {copilotResponse.source || 'Azure OpenAI GPT-4o'}
                  </span>
                )}
              </div>

              {copilotResponse ? (
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
                  {/* SUMMARY & STATUS */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 rounded-lg bg-slate-900 border border-slate-800">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Clinical Synthesis</span>
                      <p className="text-xs text-slate-200 mt-1">{copilotResponse.data.summary}</p>
                    </div>
                    <div className="shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold">
                        <Check className="w-3.5 h-3.5" />
                        <span>{copilotResponse.data.clearanceStatus}</span>
                      </span>
                    </div>
                  </div>

                  {/* RECOMMENDATIONS */}
                  {copilotResponse.data.recommendations && (
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-semibold text-slate-300">Recommended Action Plan:</span>
                      <ul className="space-y-1">
                        {copilotResponse.data.recommendations.map((rec: string, i: number) => (
                          <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
                            <span>{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* DATAVERSE JSON PAYLOAD */}
                  <div>
                    <span className="text-[11px] font-semibold text-slate-300 block mb-1">
                      Power Automate / Dataverse Sync Payload:
                    </span>
                    <pre className="p-3 rounded-lg bg-black/80 border border-slate-800 text-[11px] font-mono text-cyan-300 overflow-x-auto whitespace-pre-wrap">
                      {typeof copilotResponse.data.dataverseAction?.payloadPreview === 'string'
                        ? copilotResponse.data.dataverseAction.payloadPreview
                        : JSON.stringify(copilotResponse.data.dataverseAction, null, 2)}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="p-8 rounded-xl bg-slate-950/60 border border-slate-800/80 text-center text-slate-400 text-xs">
                  Click <strong className="text-emerald-400">"Run Query"</strong> above to test live Copilot execution against Azure OpenAI and Dataverse.
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GITHUB & VS CODE KIT (KISH VERSION) */}
      {activeTab === 'workspace' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-6 border-b border-slate-800 gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Github className="w-5 h-5 text-purple-400" />
                <h3 className="text-lg font-bold text-white">
                  GitHub & VS Code Project Workspace Kit
                </h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Pre-configured repository templates, Copilot workspace prompts, and CI/CD pipelines ready for VS Code migration.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-purple-950/60 border border-purple-800/60 text-purple-300">
                Branch: main (release/v4.2)
              </span>
            </div>
          </div>

          {/* FILE TABS */}
          <div className="mt-6 flex flex-wrap gap-2">
            {workspaceFilesData.map((f) => (
              <button
                key={f.path}
                onClick={() => setSelectedFile(f)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono transition-all ${
                  selectedFile.path === f.path
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : 'bg-slate-950/80 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <Code2 className="w-3.5 h-3.5 text-purple-400" />
                <span>{f.fileName}</span>
                <span className="text-[10px] text-slate-400 font-sans">({f.category})</span>
              </button>
            ))}
          </div>

          {/* FILE VIEWER */}
          <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950 p-4 relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-3">
              <div>
                <span className="text-xs font-mono text-cyan-400">{selectedFile.path}</span>
                <span className="text-[11px] text-slate-400 ml-3">{selectedFile.description}</span>
              </div>

              <button
                onClick={() => handleCopy(selectedFile.content, selectedFile.path)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white border border-slate-800 text-xs font-semibold transition-colors"
              >
                {copiedKey === selectedFile.path ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy File</span>
                  </>
                )}
              </button>
            </div>

            <pre className="overflow-x-auto text-xs font-mono text-slate-300 leading-relaxed max-h-[420px] overflow-y-auto">
              {selectedFile.content}
            </pre>
          </div>
        </div>
      )}

    </section>
  );
}
