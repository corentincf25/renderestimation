import React, { useState, useEffect } from 'react';
import { Layers, List, Plus, Github } from 'lucide-react';
import { Scene, Group } from './types';
import { generateId } from './utils';
import { Calculator } from './components/Calculator';
import { SceneList } from './components/SceneList';
import { GroupList } from './components/GroupList';
import { CreateGroupModal } from './components/CreateGroupModal';

function App() {
  const [activeTab, setActiveTab] = useState<'scenes' | 'groups'>('scenes');
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State initialization with localStorage check
  const [scenes, setScenes] = useState<Scene[]>(() => {
    const saved = localStorage.getItem('renderflow_scenes');
    return saved ? JSON.parse(saved) : [];
  });

  const [groups, setGroups] = useState<Group[]>(() => {
    const saved = localStorage.getItem('renderflow_groups');
    return saved ? JSON.parse(saved) : [];
  });

  // Persistence effects
  useEffect(() => {
    localStorage.setItem('renderflow_scenes', JSON.stringify(scenes));
  }, [scenes]);

  useEffect(() => {
    localStorage.setItem('renderflow_groups', JSON.stringify(groups));
  }, [groups]);

  // Handlers
  const handleSaveScene = (name: string, frameCount: number, fps: number, timePerFrameSeconds: number, groupId: string | null) => {
    const newScene: Scene = {
      id: generateId(),
      name,
      frameCount,
      fps,
      timePerFrameSeconds,
      groupId,
      createdAt: Date.now()
    };
    setScenes(prev => [newScene, ...prev]);
  };

  const handleDeleteScene = (id: string) => {
    setScenes(prev => prev.filter(s => s.id !== id));
  };

  const handleCreateGroup = (name: string, description: string, color: string) => {
    const newGroup: Group = {
      id: generateId(),
      name,
      description,
      color,
      createdAt: Date.now()
    };
    setGroups(prev => [newGroup, ...prev]);
  };

  const handleDeleteGroup = (id: string) => {
    // Unassign scenes from this group, but don't delete them
    setScenes(prev => prev.map(s => s.groupId === id ? { ...s, groupId: null } : s));
    setGroups(prev => prev.filter(g => g.id !== id));
  };

  const handleUpdateSceneGroup = (sceneId: string, groupId: string | null) => {
    setScenes(prev => prev.map(s => s.id === sceneId ? { ...s, groupId } : s));
  };

  return (
    <div className="min-h-screen pb-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-600 flex items-center justify-center">
                    <Layers className="text-white" size={18} />
                </div>
                <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                    RenderFlow
                </h1>
            </div>
            <div className="flex gap-2">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="flex items-center gap-2 text-sm bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 rounded-lg transition-all border border-slate-700"
                >
                    <Plus size={16} /> New Group
                </button>
            </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-10">
        
        {/* Calculator Section */}
        <section>
             <Calculator onSave={handleSaveScene} groups={groups} />
        </section>

        {/* Content Navigation */}
        <section>
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4 bg-slate-900/50 p-1 rounded-xl border border-slate-800">
                    <button
                        onClick={() => setActiveTab('scenes')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                            activeTab === 'scenes' 
                            ? 'bg-slate-800 text-white shadow-lg' 
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                        }`}
                    >
                        <List size={16} /> All Scenes
                        <span className="bg-slate-950 px-2 py-0.5 rounded-full text-xs text-slate-500">
                            {scenes.length}
                        </span>
                    </button>
                    <button
                        onClick={() => setActiveTab('groups')}
                        className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                            activeTab === 'groups' 
                            ? 'bg-slate-800 text-white shadow-lg' 
                            : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                        }`}
                    >
                        <Layers size={16} /> Project Groups
                        <span className="bg-slate-950 px-2 py-0.5 rounded-full text-xs text-slate-500">
                            {groups.length}
                        </span>
                    </button>
                </div>
            </div>

            {/* Dynamic Content */}
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {activeTab === 'scenes' ? (
                    <SceneList 
                        scenes={scenes} 
                        groups={groups} 
                        onDelete={handleDeleteScene} 
                        onUpdateGroup={handleUpdateSceneGroup}
                    />
                ) : (
                    <GroupList 
                        groups={groups} 
                        scenes={scenes} 
                        onDeleteGroup={handleDeleteGroup} 
                    />
                )}
            </div>
        </section>

      </main>

      <CreateGroupModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onCreate={handleCreateGroup} 
      />
    </div>
  );
}

export default App;