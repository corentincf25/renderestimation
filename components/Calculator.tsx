import React, { useState, useEffect } from 'react';
import { Clock, Film, Save, Timer, Calculator as CalcIcon } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { TimeUnit, Group } from '../types';
import { formatDuration } from '../utils';

interface CalculatorProps {
  onSave: (name: string, frameCount: number, fps: number, totalSecondsPerFrame: number, groupId: string | null) => void;
  groups: Group[];
}

export const Calculator: React.FC<CalculatorProps> = ({ onSave, groups }) => {
  const [name, setName] = useState('');
  const [fps, setFps] = useState<number>(24);
  const [frameCount, setFrameCount] = useState<number>(100);
  const [timeValue, setTimeValue] = useState<number>(10);
  const [timeUnit, setTimeUnit] = useState<TimeUnit>('minutes');
  const [selectedGroupId, setSelectedGroupId] = useState<string>('');

  const [estimatedTotal, setEstimatedTotal] = useState<number>(0);

  // Calculate total seconds per frame based on unit
  const getSecondsPerFrame = () => {
    switch (timeUnit) {
      case 'hours': return timeValue * 3600;
      case 'minutes': return timeValue * 60;
      case 'seconds': return timeValue;
      default: return timeValue;
    }
  };

  useEffect(() => {
    const totalSeconds = frameCount * getSecondsPerFrame();
    setEstimatedTotal(totalSeconds);
  }, [frameCount, timeValue, timeUnit, fps]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onSave(name, frameCount, fps, getSecondsPerFrame(), selectedGroupId || null);
    setName('');
  };

  return (
    <GlassCard className="relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="flex items-center gap-2 mb-6 text-cyan-400">
          <CalcIcon size={24} />
          <h2 className="text-xl font-bold tracking-wide uppercase">Render Estimator</h2>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Scene Name */}
          <div className="col-span-1 md:col-span-2 lg:col-span-4">
            <label className="block text-slate-400 text-xs uppercase font-semibold mb-2">Scene Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Main Character Close-up"
              className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all placeholder-slate-600"
            />
          </div>

          {/* FPS */}
          <div>
            <label className="block text-slate-400 text-xs uppercase font-semibold mb-2 flex items-center gap-1">
              <Film size={14} /> FPS
            </label>
            <input
              type="number"
              min="1"
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>

          {/* Frame Count */}
          <div>
            <label className="block text-slate-400 text-xs uppercase font-semibold mb-2 flex items-center gap-1">
              <Clock size={14} /> Total Frames
            </label>
            <input
              type="number"
              min="1"
              value={frameCount}
              onChange={(e) => setFrameCount(Number(e.target.value))}
              className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
            />
          </div>

          {/* Time Per Frame */}
          <div className="col-span-1 md:col-span-2 flex gap-2">
            <div className="flex-1">
              <label className="block text-slate-400 text-xs uppercase font-semibold mb-2 flex items-center gap-1">
                <Timer size={14} /> Time / Frame
              </label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={timeValue}
                onChange={(e) => setTimeValue(Number(e.target.value))}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
              />
            </div>
            <div className="w-1/3">
              <label className="block text-slate-400 text-xs uppercase font-semibold mb-2">&nbsp;</label>
              <select 
                value={timeUnit}
                onChange={(e) => setTimeUnit(e.target.value as TimeUnit)}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-2 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
              >
                <option value="seconds">Sec</option>
                <option value="minutes">Min</option>
                <option value="hours">Hrs</option>
              </select>
            </div>
          </div>

          {/* Group Assignment */}
           <div className="col-span-1 md:col-span-2 lg:col-span-4 flex items-end gap-4">
              <div className="flex-1">
                <label className="block text-slate-400 text-xs uppercase font-semibold mb-2">Assign to Project (Optional)</label>
                <select 
                  value={selectedGroupId}
                  onChange={(e) => setSelectedGroupId(e.target.value)}
                  className="w-full bg-slate-950/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                >
                  <option value="">-- No Group --</option>
                  {groups.map(g => (
                    <option key={g.id} value={g.id}>{g.name}</option>
                  ))}
                </select>
              </div>
           </div>

        </form>

        {/* Results Bar */}
        <div className="mt-8 pt-6 border-t border-slate-700/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="text-slate-400 text-sm">Estimated Total Render Time</span>
            <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-purple-400">
              {formatDuration(estimatedTotal)}
            </span>
            <span className="text-xs text-slate-500">
               Video Length: {formatDuration(frameCount / fps)} @ {fps}fps
            </span>
          </div>

          <button 
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-semibold py-3 px-8 rounded-lg shadow-lg shadow-cyan-900/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto justify-center"
          >
            <Save size={18} />
            Save Estimation
          </button>
        </div>
      </div>
    </GlassCard>
  );
};