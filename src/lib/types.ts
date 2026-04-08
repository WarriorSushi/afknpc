// ============================================================
// AFK NPC — Core Types
// ============================================================

// ---- NPC Types ----

export interface NPCAbilityScores {
  str: number;
  dex: number;
  con: number;
  int: number;
  wis: number;
  cha: number;
}

export interface NPC {
  id: string;
  name: string;
  race: string;
  subrace?: string;
  gender: string;
  age: string;
  alignment: string;
  class: string;
  level: number;
  background: string;

  // Appearance
  appearance: {
    height: string;
    build: string;
    hairColor: string;
    hairStyle: string;
    eyeColor: string;
    skinTone: string;
    distinguishingFeatures: string[];
    clothing: string;
  };

  // Personality
  personalityTraits: string[];
  ideals: string;
  bonds: string;
  flaws: string;
  mannerisms: string;
  voice: string;

  // Story
  backstory: string;
  motivation: string;
  secret: string;
  occupation: string;
  faction?: string;

  // Dialogue
  greeting: string;
  dialogueLines: string[];
  catchphrase: string;

  // Stats
  abilityScores: NPCAbilityScores;
  hp: number;
  ac: number;
  speed: string;
  proficiencyBonus: number;
  skills: string[];
  languages: string[];
  equipment: string[];

  // Meta
  createdAt: number;
  updatedAt: number;
}

// ---- AFK Screen Types ----

export type AFKTemplateId =
  | 'gaming-neon'
  | 'chill-lofi'
  | 'retro-pixel'
  | 'minimal-clean'
  | 'cyberpunk'
  | 'cozy-cottage'
  | 'ocean-waves'
  | 'starfield';

export interface AFKTextLayer {
  id: string;
  type: 'text';
  content: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  color: string;
  opacity: number;
  rotation: number;
  bold: boolean;
  italic: boolean;
  textAlign: 'left' | 'center' | 'right';
}

export interface AFKTimerLayer {
  id: string;
  type: 'timer';
  minutes: number;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  color: string;
  opacity: number;
  label: string;
}

export type AFKLayer = AFKTextLayer | AFKTimerLayer;

export interface AFKScreen {
  id: string;
  name: string;
  template: AFKTemplateId;
  width: number;
  height: number;
  layers: AFKLayer[];
  customColors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  createdAt: number;
  updatedAt: number;
}

export interface AFKTemplate {
  id: AFKTemplateId;
  name: string;
  description: string;
  category: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
  };
  defaultText: string;
  previewGradient: string;
}
