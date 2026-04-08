import Link from 'next/link';
import { Monitor, Users, Plus, Sparkles, LayoutGrid } from 'lucide-react';

export const metadata = { title: 'Dashboard — AFK NPC' };

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100 p-6 md:p-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight">Your Creations</h1>
            <p className="mt-2 text-zinc-400">Everything is saved locally in your browser.</p>
          </div>
          <Link href="/" className="text-sm text-zinc-400 hover:text-white transition-colors">
            &larr; Back home
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* AFK Screens Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#1e1e21] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10">
                  <Monitor className="h-5 w-5 text-teal-500" />
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">AFK Screens</h2>
              </div>
              <Link 
                href="/app/afk-builder/" 
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500/10 px-3 py-1.5 text-sm font-medium text-teal-400 hover:bg-teal-500/20 transition-colors"
              >
                <Plus className="h-4 w-4" /> New Screen
              </Link>
            </div>
            
            <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-8 text-center">
              <LayoutGrid className="mx-auto h-8 w-8 text-zinc-600 mb-3" />
              <p className="text-zinc-400 text-sm">No screens saved yet.</p>
              <Link 
                href="/app/afk-builder/"
                className="mt-4 inline-block text-sm text-teal-500 hover:text-teal-400 font-medium"
              >
                Create your first screen &rarr;
              </Link>
            </div>
          </section>

          {/* NPCs Section */}
          <section className="space-y-6">
            <div className="flex items-center justify-between border-b border-[#1e1e21] pb-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10">
                  <Users className="h-5 w-5 text-amber-500" />
                </div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold">NPC Roster</h2>
              </div>
              <Link 
                href="/app/npc-generator/" 
                className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-500 hover:bg-amber-500/20 transition-colors"
              >
                <Plus className="h-4 w-4" /> New NPC
              </Link>
            </div>
            
            <div className="rounded-2xl border border-[#1e1e21] bg-[#111113] p-8 text-center">
              <Users className="mx-auto h-8 w-8 text-zinc-600 mb-3" />
              <p className="text-zinc-400 text-sm">No NPCs generated yet.</p>
              <Link 
                href="/app/npc-generator/"
                className="mt-4 inline-block text-sm text-amber-500 hover:text-amber-400 font-medium"
              >
                Generate your first NPC &rarr;
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}