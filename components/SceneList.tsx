import React from 'react';
import { Trash2, FolderOpen, PlayCircle, Clock } from 'lucide-react';
import { Scene, Group } from '../types';
import { formatDuration } from '../utils';
import { GlassCard } from './ui/GlassCard';

interface SceneListProps {
  scenes: Scene[];
  groups: Group[];
  onDelete: (id: string) => void;
  onUpdateGroup: (sceneId: string, groupId: string | null) => void;
}

export const SceneList: React.FC<SceneListProps> = ({ scenes, groups, onDelete, onUpdateGroup }) => {
  if (scenes.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500 border border-dashed border-slate-800 rounded-xl">
        <p>No scenes saved yet. Calculate a render to start.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
      {scenes.map((scene) => {
        const totalTime = scene.frameCount * scene.timePerFrameSeconds;
        const group = groups.find(g => g.id === scene.groupId);

        return (
          <GlassCard key={scene.id} hoverEffect className="group relative">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-200">{scene.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                   {group ? (
                     <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${group.color} text-white font-medium bg-opacity-20`}>
                       {group.name}
                     </span>
                   ) : (
                     <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                       Unassigned
                     </span>
                   )}
                   <span className="text-xs text-slate-500">
                     {new Date(scene.createdAt).toLocaleDateString()}
                   </span>
                </div>
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); onDelete(scene.id); }}
                className="text-slate-500 hover:text-red-400 transition-colors p-1"
                title="Delete Scene"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-slate-950/30 p-2 rounded-lg border border-slate-800/50">
                <span className="text-xs text-slate-500 block">Frames</span>
                <span className="font-mono text-slate-300 flex items-center gap-1">
                   <PlayCircle size={12} /> {scene.frameCount}
                </span>
              </div>
              <div className="bg-slate-950/30 p-2 rounded-lg border border-slate-800/50">
                <span className="text-xs text-slate-500 block">Per Frame</span>
                <span className="font-mono text-slate-300 flex items-center gap-1">
                  <Clock size={12} /> {formatDuration(scene.timePerFrameSeconds)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-slate-700/30 pt-4">
              <div>
                <span className="text-xs text-slate-400 uppercase tracking-wider block">Est. Time</span>
                <span className="text-xl font-bold text-cyan-400">
                  {formatDuration(totalTime)}
                </span>
              </div>
              
              {/* Group Quick Switch */}
              <div className="relative group/edit">
                 <select 
                    value={scene.groupId || ""}
                    onChange={(e) => onUpdateGroup(scene.id, e.target.value || null)}
                    className="bg-transparent text-xs text-slate-500 hover:text-white border-b border-transparent hover:border-slate-500 outline-none cursor-pointer appearance-none pr-4 text-right"
                 >
                    <option value="" className="bg-slate-900">No Group</option>
                    {groups.map(g => (
                        <option key={g.id} value={g.id} className="bg-slate-900 text-white">
                            Move to {g.name}
                        </option>
                    ))}
                 </select>
                 <FolderOpen size={12} className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500"/>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
};