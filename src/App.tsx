/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Activity, Server, HardDrive, ShieldCheck, Download, Smartphone, CheckCircle, Wifi, Play, FileJson, Settings as SettingsIcon, Save } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'settings'>('dashboard');
  const [backupDir, setBackupDir] = useState('D:\\Photos');
  const [isSaving, setIsSaving] = useState(false);

  const handleSaveSettings = () => {
    setIsSaving(true);
    setTimeout(() => setIsSaving(false), 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0C10] text-[#E2E8F0] font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="border-b border-white/5 bg-[#0F1117] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
              <Server className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight cursor-pointer" onClick={() => setActiveTab('dashboard')}>
              Private Gallery <span className="text-slate-500 font-normal text-lg">Dashboard</span>
            </span>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex gap-4 text-sm font-medium text-slate-400">
              <button 
                onClick={() => setActiveTab('dashboard')}
                className={`hover:text-white transition-colors ${activeTab === 'dashboard' ? 'text-white' : ''}`}
              >
                Overview
              </button>
              <button 
                onClick={() => setActiveTab('settings')}
                className={`hover:text-white transition-colors ${activeTab === 'settings' ? 'text-white' : ''}`}
              >
                Settings
              </button>
            </div>
            <div className="flex items-center space-x-2 text-[10px] font-bold text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span>Server Online</span>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        
        {/* Project Generation Notice */}
        {activeTab === 'dashboard' && (
          <div className="bg-[#161922] border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
            <div className="space-y-3">
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-400" />
                Project Generated Successfully
              </h1>
              <p className="text-slate-400 max-w-2xl leading-relaxed">
                Your self-hosted ecosystem is ready. You are currently viewing the <strong>Web Dashboard</strong>. The workspace also contains the full <strong>React Native Expo</strong> mobile application (in <code className="bg-white/10 px-1.5 py-0.5 rounded text-slate-200 font-mono text-sm">/mobile</code>) and the <strong>Python FastAPI</strong> server (in <code className="bg-white/10 px-1.5 py-0.5 rounded text-slate-200 font-mono text-sm">/server</code>).
              </p>
            </div>
            <a href="/README.md" target="_blank" className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg font-medium transition-colors flex items-center space-x-2 shrink-0">
              <FileJson className="w-4 h-4" />
              <span>View README</span>
            </a>
          </div>
        )}

        {/* Dashboard Grid */}
        {activeTab === 'dashboard' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Storage Card */}
          <div className="bg-[#161922] p-5 rounded-2xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center text-slate-500 uppercase tracking-widest text-[10px] font-bold">
              <h3>Storage Usage</h3>
              <HardDrive className="w-4 h-4" />
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold text-white">142.5 <span className="text-sm text-slate-500 font-normal">GB</span></div>
              <p className="text-xs text-slate-500">of 2.0 TB available on D:\Photos</p>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3">
              <div className="bg-blue-500 h-full rounded-full" style={{ width: '7%' }}></div>
            </div>
          </div>

          {/* Sync Status */}
          <div className="bg-[#161922] p-5 rounded-2xl border border-white/5 space-y-4">
             <div className="flex justify-between items-center text-slate-500 uppercase tracking-widest text-[10px] font-bold">
              <h3>Connected Devices</h3>
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
                  <div>
                    <div className="font-medium text-sm text-slate-200">Pixel 8 Pro</div>
                    <div className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5"><Wifi className="w-3 h-3"/> Synced just now</div>
                  </div>
                </div>
                <div className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-1 rounded border border-blue-500/20">
                  ACTIVE
                </div>
              </div>
            </div>
          </div>

          {/* Activity */}
          <div className="bg-[#161922] p-5 rounded-2xl border border-white/5 space-y-4">
            <div className="flex justify-between items-center text-slate-500 uppercase tracking-widest text-[10px] font-bold">
              <h3>Recent Activity</h3>
              <Activity className="w-4 h-4" />
            </div>
            <div className="space-y-3 font-mono text-[11px]">
              {[
                { name: 'IMG_20260715_1201.jpg', size: '4.2 MB', time: '2 min ago' },
                { name: 'VID_20260715_1150.mp4', size: '124 MB', time: '12 min ago' },
                { name: 'IMG_20260714_2041.jpg', size: '3.1 MB', time: '1 day ago' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center p-2 border-b border-white/5 last:border-0 hover:bg-white/5 rounded transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div>
                    <span className="truncate text-slate-300">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-4 text-slate-500 shrink-0 ml-4">
                    <span>{item.size}</span>
                    <span className="text-right w-16">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        ) : (
          /* Settings View */
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="bg-[#161922] p-6 rounded-2xl border border-white/5 space-y-6">
              <div className="flex items-center gap-3 text-white border-b border-white/5 pb-4">
                <SettingsIcon className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-bold">Server Settings</h2>
              </div>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-300">Backup Directory</label>
                  <p className="text-xs text-slate-500">The absolute path on your server where photos and videos will be saved. Changing this will not affect the mobile app.</p>
                  <div className="flex gap-3">
                    <input 
                      type="text" 
                      value={backupDir}
                      onChange={(e) => setBackupDir(e.target.value)}
                      className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 font-mono text-sm"
                    />
                    <button 
                      onClick={handleSaveSettings}
                      disabled={isSaving}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 disabled:opacity-50"
                    >
                      {isSaving ? <Activity className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      <span>{isSaving ? 'Saving...' : 'Save'}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2 pt-4">
                  <label className="text-sm font-medium text-slate-300">Folder Organization</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 text-sm appearance-none">
                    <option value="year_month">Year / Month (e.g. 2026/07/)</option>
                    <option value="year_month_day">Year / Month / Day</option>
                    <option value="flat">Flat (All files in one folder)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-8 py-3 border-t border-white/5 bg-[#0F1117] flex flex-col sm:flex-row justify-between items-center mt-auto gap-2">
        <div className="text-[10px] text-slate-600 uppercase font-bold tracking-[0.2em]">Primary Storage: {backupDir}</div>
        <div className="text-[10px] text-slate-600 uppercase font-bold tracking-[0.2em]">No Accounts • No Cloud • Total Privacy</div>
      </footer>
    </div>
  );
}
