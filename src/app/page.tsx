import Link from 'next/link';
import { Monitor, Users, Sparkles, Gamepad2, ArrowRight, Layers, Dice6, Download } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-zinc-100">
      <nav className="border-b border-[#1e1e21]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <Gamepad2 className="h-5 w-5 text-teal-500" />
            <span className="font-[family-name:var(--font-display)] text-lg font-bold tracking-tight">AFK NPC</span>
          </div>
          <Link href="/app/" className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-4 py-2 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400 transition-colors">
            Open toolkit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#1e1e21] bg-[#111113] px-4 py-1.5 text-xs text-zinc-400">
            <Sparkles className="h-3.5 w-3.5 text-teal-500" />
            For streamers & dungeon masters
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl">
            Your stream is
            <span className="bg-gradient-to-r from-teal-400 to-sky-400 bg-clip-text text-transparent"> AFK</span>.
            <br />Your NPCs
            <span className="bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent"> aren&apos;t</span>.
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
            Build gorgeous AFK/BRB screens for Twitch and YouTube. Generate rich NPC characters for D&amp;D campaigns. All free, all in your browser.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/app/afk-builder/" className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-6 py-3 text-sm font-semibold text-[#0a0a0b] hover:bg-teal-400 transition-colors">
              <Monitor className="h-4 w-4" /> Build AFK screen
            </Link>
            <Link href="/app/npc-generator/" className="inline-flex items-center gap-2 rounded-xl border border-[#1e1e21] px-6 py-3 text-sm font-medium text-zinc-300 hover:bg-[#18181b] transition-colors">
              <Dice6 className="h-4 w-4" /> Generate NPC
            </Link>
          </div>
        </div>
      </section>

      {/* Two product showcase */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* AFK Builder */}
          <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-500/10">
              <Monitor className="h-6 w-6 text-teal-500" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">AFK Screen Builder</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Professional stream screens in seconds. Choose from animated templates, customize colors, text, and timing. Export as HTML overlays for OBS or download as images.
            </p>
            <ul className="mt-5 space-y-2.5">
              {['Animated backgrounds with particle effects', 'Countdown timers & auto-return messages', '12 professional templates included', 'Export as OBS browser source or PNG'].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* NPC Generator */}
          <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/10">
              <Users className="h-6 w-6 text-amber-500" />
            </div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold">NPC Generator</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Generate rich, coherent NPCs for D&amp;D, Pathfinder, or any TTRPG. Full characters with personality, backstory, dialogue, stat blocks, and secrets. Save your collection.
            </p>
            <ul className="mt-5 space-y-2.5">
              {['Personality traits, flaws, bonds & ideals', 'Procedural backstory with narrative coherence', 'Ready-to-use dialogue lines for each NPC', 'Stat blocks, appearance, inventory & secrets'].map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* More features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-teal-500">Features</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-bold">Built for creators</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard icon={Layers} title="Template Library" description="Start from professionally designed templates for both AFK screens and NPC archetypes." />
          <FeatureCard icon={Download} title="Export Everything" description="Download AFK screens as PNG/HTML. Export NPCs as printable PDF character sheets." />
          <FeatureCard icon={Dice6} title="Smart Randomization" description="NPC traits are correlated — a cowardly merchant won't randomly have a war hero backstory." />
          <FeatureCard icon={Monitor} title="OBS Ready" description="AFK screens work as OBS browser sources with transparent backgrounds and animations." />
          <FeatureCard icon={Sparkles} title="No Account Needed" description="Everything saves to your browser. No sign-up, no cloud, no tracking." />
          <FeatureCard icon={Gamepad2} title="System Agnostic" description="NPC generator works with D&D 5e, Pathfinder, or any tabletop RPG system." />
        </div>
      </section>

      <footer className="border-t border-[#1e1e21]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <Gamepad2 className="h-4 w-4 text-teal-500" />
            <span className="font-[family-name:var(--font-display)] text-sm font-bold">AFK NPC</span>
          </div>
          <p className="text-xs text-zinc-600">Free. No tracking. Your data stays local.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: typeof Monitor; title: string; description: string }) {
  return (
    <div className="rounded-3xl border border-[#1e1e21] bg-[#111113] p-6 transition-colors hover:border-teal-500/20">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/10">
        <Icon className="h-5 w-5 text-teal-500" />
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-zinc-400">{description}</p>
    </div>
  );
}
