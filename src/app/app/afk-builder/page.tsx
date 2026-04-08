'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Download, Monitor, Play, Settings, Type, Clock, Layers, Image as ImageIcon, Save, ArrowLeft } from 'lucide-react';
import { AFKScreen, AFKTemplateId } from '@/lib/types';

export default function AFKBuilderPage() {
  const [template, setTemplate] = useState<AFKTemplateId>('gaming-neon');
  const [text, setText] = useState('BE RIGHT BACK');
  const [subtext, setSubtext] = useState('Getting some water');
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Timer logic for live preview
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(s => s - 1);
        } else if (minutes > 0) {
          setMinutes(m => m - 1);
          setSeconds(59);
        } else {
          setTimerRunning(false);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, minutes, seconds]);

  // Render logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Fixed 16:9 canvas internally
    canvas.width = 1920;
    canvas.height = 1080;

    // Background
    ctx.fillStyle = template === 'gaming-neon' ? '#0a0a0b' : '#111113';
    ctx.fillRect(0, 0, 1920, 1080);

    // Accent lines / gradients (mock template styling)
    if (template === 'gaming-neon') {
      const gradient = ctx.createLinearGradient(0, 0, 1920, 1080);
      gradient.addColorStop(0, 'rgba(20, 184, 166, 0.1)'); // teal
      gradient.addColorStop(1, 'rgba(139, 92, 246, 0.1)'); // violet
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1920, 1080);
      
      // Neon bar
      ctx.fillStyle = '#14b8a6';
      ctx.shadowColor = '#14b8a6';
      ctx.shadowBlur = 20;
      ctx.fillRect(400, 300, 1120, 8);
      ctx.shadowBlur = 0; // reset
    }

    // Main Text
    ctx.font = 'bold 120px "Bricolage Grotesque", system-ui, sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text.toUpperCase(), 960, 480);

    // Subtext
    ctx.font = '40px "Inter", system-ui, sans-serif';
    ctx.fillStyle = '#a1a1aa'; // zinc-400
    ctx.fillText(subtext, 960, 600);

    // Timer
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    ctx.font = 'bold 180px "JetBrains Mono", monospace';
    
    // Timer gradient
    const timeGradient = ctx.createLinearGradient(800, 700, 1120, 900);
    timeGradient.addColorStop(0, '#14b8a6');
    timeGradient.addColorStop(1, '#38bdf8');
    ctx.fillStyle = timeGradient;
    
    ctx.fillText(timeStr, 960, 820);

  }, [template, text, subtext, minutes, seconds]);

  const handleExport = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Export exactly what's on canvas
    const dataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `afk-screen-${template}.png`;
    link.href = dataUrl;
    link.click();
  };

  const saveScreen = () => {
    const screens = JSON.parse(localStorage.getItem('afk_screens') || '[]');
    const newScreen = {
      id: crypto.randomUUID(),
      name: `${text} - ${template}`,
      template,
      text,
      subtext,
      minutes,
      createdAt: Date.now()
    };
    localStorage.setItem('afk_screens', JSON.stringify([...screens, newScreen]));
    alert('Screen saved to your dashboard!');
  };

  return (
    <div className="flex h-screen flex-col bg-[#0a0a0b] text-zinc-100">
      {/* Top Navbar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#1e1e21] px-4 md:px-6">
        <div className="flex items-center gap-4">
          <Link href="/app/" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span className="text-sm font-medium hidden sm:inline">Back</span>
          </Link>
          <div className="h-4 w-px bg-[#1e1e21]" />
          <div className="flex items-center gap-2">
            <Monitor className="h-4 w-4 text-teal-500" />
            <span className="font-[family-name:var(--font-display)] font-semibold tracking-tight">AFK Builder</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={saveScreen}
            className="inline-flex items-center gap-2 rounded-lg border border-[#1e1e21] px-3 py-1.5 text-sm font-medium text-zinc-300 hover:bg-[#18181b] transition-colors"
          >
            <Save className="h-4 w-4" /> <span className="hidden sm:inline">Save</span>
          </button>
          <button 
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg bg-teal-500 px-4 py-1.5 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400 transition-colors"
          >
            <Download className="h-4 w-4" /> Export PNG
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar (Controls) */}
        <aside className="w-80 shrink-0 border-r border-[#1e1e21] bg-[#0d0d0f] overflow-y-auto hidden md:block">
          <div className="p-6 space-y-8">
            {/* Section: Template */}
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
                <Settings className="h-3.5 w-3.5" /> Template
              </h3>
              <select 
                value={template}
                onChange={(e) => setTemplate(e.target.value as AFKTemplateId)}
                className="w-full rounded-xl border border-[#1e1e21] bg-[#111113] p-3 text-sm text-zinc-200 outline-none focus:border-teal-500/50"
              >
                <option value="gaming-neon">Gaming Neon</option>
                <option value="minimal-clean">Minimal Clean</option>
                <option value="retro-pixel">Retro Pixel (Coming Soon)</option>
              </select>
            </div>

            {/* Section: Text */}
            <div className="space-y-4">
              <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
                <Type className="h-3.5 w-3.5" /> Content
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="mb-1.5 block text-xs text-zinc-400">Main Title</label>
                  <input 
                    type="text" 
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="w-full rounded-xl border border-[#1e1e21] bg-[#111113] p-3 text-sm text-zinc-200 outline-none focus:border-teal-500/50"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs text-zinc-400">Subtitle</label>
                  <input 
                    type="text" 
                    value={subtext}
                    onChange={(e) => setSubtext(e.target.value)}
                    className="w-full rounded-xl border border-[#1e1e21] bg-[#111113] p-3 text-sm text-zinc-200 outline-none focus:border-teal-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Section: Timer */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  <Clock className="h-3.5 w-3.5" /> Countdown
                </h3>
                <button 
                  onClick={() => setTimerRunning(!timerRunning)}
                  className={`flex h-6 w-6 items-center justify-center rounded-md ${timerRunning ? 'bg-rose-500/20 text-rose-500' : 'bg-teal-500/20 text-teal-500'}`}
                >
                  <Play className="h-3 w-3" />
                </button>
              </div>
              
              <div className="flex gap-3">
                <div className="flex-1">
                  <label className="mb-1.5 block text-xs text-zinc-400">Minutes</label>
                  <input 
                    type="number" 
                    min="0"
                    max="60"
                    value={minutes}
                    onChange={(e) => setMinutes(parseInt(e.target.value) || 0)}
                    disabled={timerRunning}
                    className="w-full rounded-xl border border-[#1e1e21] bg-[#111113] p-3 text-sm text-zinc-200 outline-none focus:border-teal-500/50 disabled:opacity-50"
                  />
                </div>
                <div className="flex-1">
                  <label className="mb-1.5 block text-xs text-zinc-400">Seconds</label>
                  <input 
                    type="number" 
                    min="0"
                    max="59"
                    value={seconds}
                    onChange={(e) => setSeconds(parseInt(e.target.value) || 0)}
                    disabled={timerRunning}
                    className="w-full rounded-xl border border-[#1e1e21] bg-[#111113] p-3 text-sm text-zinc-200 outline-none focus:border-teal-500/50 disabled:opacity-50"
                  />
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Canvas Area */}
        <main className="flex-1 bg-[#0a0a0b] p-4 md:p-8 flex items-center justify-center overflow-auto relative">
          {/* Checkerboard background for transparency context */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(45deg, #fff 25%, transparent 25%), linear-gradient(-45deg, #fff 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #fff 75%), linear-gradient(-45deg, transparent 75%, #fff 75%)', backgroundSize: '20px 20px', backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px' }} />
          
          <div className="relative w-full max-w-[1280px] aspect-video rounded-md overflow-hidden shadow-2xl ring-1 ring-[#1e1e21] bg-black">
            <canvas 
              ref={canvasRef} 
              className="w-full h-full object-contain"
            />
          </div>
        </main>
      </div>
    </div>
  );
}