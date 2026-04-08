# afknpc.com — Product Plan

## What It Is
**AFK NPC** — A professional streamer & TTRPG toolkit. Two core products in one:

1. **AFK Screen Builder** — Create beautiful, animated AFK/BRB screens for Twitch/YouTube streams. Export as HTML overlays or downloadable images. Themes, custom text, countdown timers, animated backgrounds.

2. **NPC Generator** — Deep NPC character generator for D&D, Pathfinder, and other TTRPGs. Generates full NPCs with personality traits, backstory, dialogue lines, stat blocks, appearance, motivations, secrets, and relationships. Save collections, export as PDF character sheets.

## Why It's Complex ($30/mo worthy)
- AFK screens: Canvas-based editor with layers, animation timeline, theme system, live preview, export pipeline
- NPC generator: Multi-table random generation with coherent narrative logic, trait correlation, faction systems
- Both tools have deep customization and real utility for streamers/DMs
- IndexedDB for saving creations, no account needed

## Target Audience
- Twitch/YouTube streamers (AFK screens)
- D&D/Pathfinder DMs and players (NPC generator)
- Content creators who need quick, polished assets

## Pages
1. Landing page — hero, features, showcase
2. /app — dashboard (saved screens + NPCs)
3. /app/afk-builder — AFK screen editor with templates, layers, animations, export
4. /app/npc-generator — Full NPC creation with randomization + manual editing
5. /app/npc/view — View/print NPC character sheet
6. /app/gallery — Community showcase of AFK screen templates

## Tech
- Next.js static export, GitHub Pages
- Canvas API for AFK screen rendering
- IndexedDB for persistence
- html2canvas or native canvas for image export
- OLED dark theme, teal accents
