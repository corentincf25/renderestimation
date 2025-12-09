import React from 'react';
import { Folder, Layers, Clock, Trash2 } from 'lucide-react';
import { Scene, Group } from '../types';
import { formatDuration } from '../utils';
import { GlassCard } from './ui/GlassCard';

interface GroupListProps {
  groups: Group[];
  scenes: Scene[];
  onDeleteGroup: (id: string) => void;
}

export const GroupList: React.FC<GroupListProps> = ({ groups, scenes, onDeleteGroup }) => {
  if (groups.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 border border-dashed border-slate-800 rounded-xl">
        <p>No project groups created. Create one to organize your scenes.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {groups.map((group) => {
        // Calculate Group Stats
        const groupScenes = scenes.filter(s => s.groupId === group.id);
        const totalScenes = groupScenes.length;
        const totalFrames = groupScenes.reduce((acc, s) => acc + s.frameCount, 0);
        const totalRenderTime = groupScenes.reduce((acc, s) => acc + (s.frameCount * s.timePerFrameSeconds), 0);
        
        // Avg time per frame across all scenes (weighted by frame count)
        const avgTimePerFrame = totalFrames > 0 
            ? groupScenes.reduce((acc, s) => acc + (s.timePerFrameSeconds * s.frameCount), 0) / totalFrames
            : 0;

        return (
          <GlassCard key={group.id} className="relative overflow-hidden group">
            {/* Header background with gradient */}
            <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${group.color}`}></div>
            
            <div className="flex justify-between items-start mb-6 mt-2">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${group.color} flex items-center justify-center shadow-lg`}>
                  <Folder className="text-white" size={20} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{group.name}</h3>
                  <p className="text-xs text-slate-400">{group.description || "No description"}</p>
                </div>
              </div>
               <button 
                onClick={() => {
                    if(window.confirm('Delete this group? Scenes will be unassigned.')) {
                        onDeleteGroup(group.id);
                    }
                }}
                className="text-slate-600 hover:text-red-400 transition-colors"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-slate-950/30 rounded-lg border border-slate-800">
                    <span className="block text-2xl font-bold text-white">{totalScenes}</span>
                    <span className="text-xs text-slate-500 uppercase">Scenes</span>
                </div>
                <div className="text-center p-3 bg-slate-950/30 rounded-lg border border-slate-800">
                    <span className="block text-2xl font-bold text-white">{totalFrames}</span>
                    <span className="text-xs text-slate-500 uppercase">Frames</span>
                </div>
                 <div className="text-center p-3 bg-slate-950/30 rounded-lg border border-slate-800">
                    <span className="block text-lg font-bold text-white leading-8">{formatDuration(avgTimePerFrame)}</span>
                    <span className="text-xs text-slate-500 uppercase">Avg / Frame</span>
                </div>
            </div>

            <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-400">
                    <Clock size={16} />
                    <span className="text-sm font-medium">Total Project Time</span>
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    {formatDuration(totalRenderTime)}
                </span>
            </div>

            {/* Mini List of Scenes */}
            <div className="mt-4 max-h-40 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
                {groupScenes.map(scene => (
                    <div key={scene.id} className="flex justify-between items-center text-xs p-2 rounded hover:bg-slate-800/50 transition-colors">
                        <span className="text-slate-300 truncate max-w-[60%]">{scene.name}</span>
                        <span className="text-slate-500">{formatDuration(scene.frameCount * scene.timePerFrameSeconds)}</span>
                    </div>
                ))}
            </div>

          </GlassCard>
        );
      })}
    </div>
  );
};