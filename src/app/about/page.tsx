import Link from 'next/link';
import { ArrowLeft, Monitor, Heart, Shield, Code2 } from 'lucide-react';

export const metadata = { title: 'About — AFK NPC' };

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <nav className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back Home
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight sm:text-5xl mb-6">
          About AFK NPC
        </h1>
        
        <div className="prose prose-invert prose-zinc max-w-none text-zinc-300">
          <p className="text-xl text-zinc-400 leading-relaxed mb-10">
            AFK NPC was built with a simple premise: creative tools shouldn't require subscriptions, forced cloud syncs, or bloatware.
          </p>

          <div className="space-y-12">
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Monitor className="h-6 w-6 text-teal-500" />
                <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] m-0">The AFK Builder</h2>
              </div>
              <p>
                Streamers need professional BRB and AFK screens, but most tools are either rigid templates or complex video editors. Our canvas-based editor lets you build pixel-perfect screens right in your browser, exporting instantly to PNG. No rendering wait times, no watermarks.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="h-6 w-6 text-amber-500" />
                <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] m-0">The NPC Generator</h2>
              </div>
              <p>
                Dungeon Masters have too much to prep. While other generators just spit out random names and classes, our generator focuses on narrative hooks. We correlate traits, build internal logic (a cowardly merchant won't have a war hero background), and focus on the things you actually need at the table: motivations, secrets, and instant stat blocks.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="h-6 w-6 text-violet-500" />
                <h2 className="text-2xl font-bold font-[family-name:var(--font-display)] m-0">Local-First Philosophy</h2>
              </div>
              <p>
                Your creations belong to you. We don't store your AFK screens or your NPC rosters on our servers. Everything saves to your browser's local storage. This means the app is instantly fast, works offline, and respects your privacy by default.
              </p>
            </section>
          </div>

          <div className="mt-16 pt-8 border-t border-[#1e1e21] text-center">
            <p className="flex items-center justify-center gap-2 text-sm text-zinc-500">
              Built with <Heart className="h-4 w-4 text-rose-500 fill-rose-500" /> for the creator community.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}