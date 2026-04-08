'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Download, Save, RefreshCw, ChevronLeft, User, Shield, Sword, MessageSquare, BookOpen, Dice5 } from 'lucide-react';
import { NPC } from '@/lib/types';

// Mock generation logic
const FIRST_NAMES = ['Elara', 'Thorne', 'Valerius', 'Kaelen', 'Lyra', 'Dorian', 'Sylas', 'Oriya', 'Finnian', 'Seraphina'];
const LAST_NAMES = ['Starweaver', 'Ironfoot', 'Stormrider', 'Shadowwalker', 'Brightwood', 'Dawnbringer', 'Nightbane', 'Frostbeard'];
const RACES = ['Human', 'Elf', 'Dwarf', 'Halfling', 'Dragonborn', 'Tiefling', 'Half-Orc', 'Gnome'];
const CLASSES = ['Fighter', 'Rogue', 'Wizard', 'Cleric', 'Bard', 'Paladin', 'Ranger', 'Warlock'];
const BACKGROUNDS = ['Acolyte', 'Charlatan', 'Criminal', 'Entertainer', 'Folk Hero', 'Guild Artisan', 'Hermit', 'Noble'];

const TRAITS = ['Generous', 'Stubborn', 'Curious', 'Pessimistic', 'Loyal', 'Deceitful', 'Brave', 'Cowardly'];
const IDEALS = ['Freedom', 'Power', 'Knowledge', 'Justice', 'Tradition', 'Wealth', 'Beauty', 'Balance'];
const BONDS = ['Protecting my family', 'Seeking revenge', 'Restoring my honor', 'Finding a lost artifact', 'Serving my deity'];
const FLAWS = ['Greedy', 'Arrogant', 'Impulsive', 'Secretive', 'Gullible', 'Vengeful', 'Vain', 'Paranoid'];

const MOTIVATIONS = ['Wants to become wealthy to prove their family wrong.', 'Searching for a cure for a magical disease.', 'Trying to clear their name of a crime they didn\'t commit.', 'Wants to explore every corner of the world.'];
const SECRETS = ['Is actually a spy for a rival kingdom.', 'Stole their prized weapon from a grave.', 'Is secretly terrified of the dark.', 'Owes a massive debt to a dangerous crime lord.'];

export default function NPCGeneratorPage() {
  const [npc, setNpc] = useState<Partial<NPC> | null>(null);

  const generateNPC = () => {
    const r = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];
    
    const newNPC: Partial<NPC> = {
      id: crypto.randomUUID(),
      name: `${r(FIRST_NAMES)} ${r(LAST_NAMES)}`,
      race: r(RACES),
      class: r(CLASSES),
      background: r(BACKGROUNDS),
      alignment: r(['Lawful Good', 'Neutral Good', 'Chaotic Good', 'Lawful Neutral', 'True Neutral', 'Chaotic Neutral', 'Lawful Evil', 'Neutral Evil', 'Chaotic Evil']),
      level: Math.floor(Math.random() * 10) + 1,
      
      personalityTraits: [r(TRAITS), r(TRAITS)],
      ideals: r(IDEALS),
      bonds: r(BONDS),
      flaws: r(FLAWS),
      
      motivation: r(MOTIVATIONS),
      secret: r(SECRETS),
      
      abilityScores: {
        str: Math.floor(Math.random() * 10) + 8,
        dex: Math.floor(Math.random() * 10) + 8,
        con: Math.floor(Math.random() * 10) + 8,
        int: Math.floor(Math.random() * 10) + 8,
        wis: Math.floor(Math.random() * 10) + 8,
        cha: Math.floor(Math.random() * 10) + 8,
      },
      hp: Math.floor(Math.random() * 50) + 10,
      ac: Math.floor(Math.random() * 8) + 10,
    };
    
    setNpc(newNPC);
  };

  const saveNpc = () => {
    if (!npc) return;
    const npcs = JSON.parse(localStorage.getItem('afk_npcs') || '[]');
    localStorage.setItem('afk_npcs', JSON.stringify([...npcs, { ...npc, createdAt: Date.now() }]));
    alert('NPC saved to your roster!');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#1e1e21] bg-[#0a0a0b]/80 px-4 backdrop-blur-md md:px-8">
        <div className="flex items-center gap-4">
          <Link href="/app/" className="text-zinc-400 hover:text-white transition-colors">
            <ChevronLeft className="h-5 w-5" />
          </Link>
          <div className="h-5 w-px bg-[#1e1e21]" />
          <h1 className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight text-amber-500">NPC Generator</h1>
        </div>
        
        <div className="flex items-center gap-3">
          {npc && (
            <button 
              onClick={saveNpc}
              className="inline-flex items-center gap-2 rounded-xl border border-[#1e1e21] bg-[#111113] px-4 py-2 text-sm font-medium text-zinc-300 hover:bg-[#18181b] transition-colors"
            >
              <Save className="h-4 w-4" /> Save
            </button>
          )}
          <button 
            onClick={generateNPC}
            className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-2 text-sm font-semibold text-[#0a0a0b] hover:bg-amber-400 transition-colors"
          >
            <RefreshCw className={`h-4 w-4 ${!npc ? 'animate-pulse' : ''}`} /> {npc ? 'Reroll NPC' : 'Generate NPC'}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl p-4 md:p-8">
        {!npc ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <Dice5 className="h-10 w-10 text-amber-500" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">Roll the dice</h2>
            <p className="mt-4 max-w-md text-zinc-400">Click generate to instantly create a fully-fleshed out NPC with personality, stats, and narrative hooks.</p>
            <button 
              onClick={generateNPC}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-base font-bold text-[#0a0a0b] hover:bg-amber-400 transition-colors shadow-[0_0_40px_-10px_rgba(245,158,11,0.5)]"
            >
              Generate First NPC
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left Column: Identity & Story */}
            <div className="lg:col-span-2 space-y-6">
              {/* Identity Header */}
              <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <User className="h-48 w-48" />
                </div>
                <div className="relative z-10">
                  <h2 className="font-[family-name:var(--font-display)] text-4xl font-black text-amber-500">{npc.name}</h2>
                  <p className="mt-2 text-lg text-zinc-300 flex items-center gap-2">
                    <span className="font-medium text-white">Level {npc.level}</span> • {npc.alignment} • {npc.race} {npc.class}
                  </p>
                  <div className="mt-6 inline-flex rounded-lg border border-[#1e1e21] bg-[#0a0a0b] p-1 shadow-sm">
                    <span className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-400">Background</span>
                    <span className="border-l border-[#1e1e21] px-3 py-1.5 text-sm font-medium text-white">{npc.background}</span>
                  </div>
                </div>
              </div>

              {/* Personality Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card icon={MessageSquare} title="Personality" color="text-sky-400" bg="bg-sky-400/10">
                  <ul className="space-y-2">
                    {npc.personalityTraits?.map((t, i) => (
                      <li key={i} className="flex gap-2 text-sm text-zinc-300">
                        <span className="text-sky-500">•</span> {t}
                      </li>
                    ))}
                  </ul>
                </Card>
                <Card icon={BookOpen} title="Ideals" color="text-emerald-400" bg="bg-emerald-400/10">
                  <p className="text-sm text-zinc-300">{npc.ideals}</p>
                </Card>
                <Card icon={Shield} title="Bonds" color="text-rose-400" bg="bg-rose-400/10">
                  <p className="text-sm text-zinc-300">{npc.bonds}</p>
                </Card>
                <Card icon={Sword} title="Flaws" color="text-violet-400" bg="bg-violet-400/10">
                  <p className="text-sm text-zinc-300">{npc.flaws}</p>
                </Card>
              </div>

              {/* Narrative Hooks */}
              <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-8">
                <h3 className="mb-6 flex items-center gap-3 font-[family-name:var(--font-display)] text-xl font-bold">
                  <BookOpen className="h-5 w-5 text-amber-500" /> Narrative Hooks
                </h3>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Primary Motivation</h4>
                    <p className="text-sm leading-relaxed text-zinc-300 border-l-2 border-amber-500/30 pl-4">{npc.motivation}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">Dark Secret</h4>
                    <p className="text-sm leading-relaxed text-zinc-300 border-l-2 border-rose-500/30 pl-4 italic">{npc.secret}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Stats block */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-amber-500/20 bg-gradient-to-b from-[#1a140d] to-[#111113] p-6 shadow-xl shadow-amber-500/5">
                <h3 className="mb-4 font-[family-name:var(--font-display)] text-xl font-bold text-amber-500 border-b border-amber-500/20 pb-4">
                  Stat Block
                </h3>
                
                <div className="flex justify-between mb-6">
                  <div className="text-center">
                    <span className="block text-xs font-bold uppercase text-zinc-500">AC</span>
                    <span className="block text-xl font-black">{npc.ac}</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-xs font-bold uppercase text-zinc-500">HP</span>
                    <span className="block text-xl font-black text-rose-400">{npc.hp}</span>
                  </div>
                  <div className="text-center">
                    <span className="block text-xs font-bold uppercase text-zinc-500">Speed</span>
                    <span className="block text-xl font-black">30ft</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-6">
                  {Object.entries(npc.abilityScores || {}).map(([stat, val]) => {
                    const mod = Math.floor((Number(val) - 10) / 2);
                    return (
                      <div key={stat} className="rounded-xl border border-[#1e1e21] bg-[#0a0a0b] p-3 text-center">
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-zinc-500">{stat}</span>
                        <span className="block text-lg font-black mt-1">{val}</span>
                        <span className="block text-xs font-medium text-zinc-400 mt-0.5">{mod >= 0 ? `+${mod}` : mod}</span>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-4 border-t border-[#1e1e21]">
                  <p className="text-xs text-zinc-500 text-center">Generated for D&D 5e / d20 Systems</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function Card({ icon: Icon, title, children, color, bg }: any) {
  return (
    <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-5">
      <div className="flex items-center gap-3 mb-3">
        <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${bg}`}>
          <Icon className={`h-4 w-4 ${color}`} />
        </div>
        <h3 className="font-bold">{title}</h3>
      </div>
      {children}
    </div>
  );
}