import type { AboutContent, TeamMember } from '../about';
import { DOSSIER_HEADINGS } from './lore';

export type LightbearerId = 'elias' | 'tosin' | 'lucia' | 'earl' | 'dmitri' | 'jihoon' | 'jihyun';

export interface LightbearerRecord {
  id: LightbearerId;
  /** aboutContent.pastorName or team[i].name */
  name: string;
  /** 'High Lightbearer' (pastor) or team[i].revealedRole */
  role: string;
  /** aboutContent.pastorImage or team[i].image */
  image: string;
  /** aboutContent.pastorAlt or team[i].alt (never contains the role) */
  alt: string;
  source: 'pastor' | 'team';
}

/** The pastor's archive-only title. about.ts has no revealed role for him. */
export const PASTOR_ROLE = 'High Lightbearer';

const ORDER: readonly { id: LightbearerId; teamName?: string }[] = [
  { id: 'elias' },
  { id: 'tosin', teamName: 'Deacon Oluwatosin Akintola' },
  { id: 'lucia', teamName: 'Sister Lucia Benedetti' },
  { id: 'earl', teamName: 'Deacon Earl Whitlock' },
  { id: 'dmitri', teamName: 'Brother Dmitri Volkov' },
  { id: 'jihoon', teamName: 'Brother Park Ji-hoon' },
  { id: 'jihyun', teamName: 'Brother Park Ji-hyun' },
];

/** Builds the seven Lightbearers from aboutContent. Throws if a team member is missing. */
export function buildLightbearers(about: AboutContent): readonly LightbearerRecord[] {
  return ORDER.map((entry): LightbearerRecord => {
    if (entry.teamName === undefined) {
      return {
        id: entry.id,
        name: about.pastorName,
        role: PASTOR_ROLE,
        image: about.pastorImage,
        alt: about.pastorAlt,
        source: 'pastor',
      };
    }
    const member: TeamMember | undefined = about.team.find((m) => m.name === entry.teamName);
    if (!member) {
      throw new Error(`Lightbearer "${entry.teamName}" not found in aboutContent.team`);
    }
    return {
      id: entry.id,
      name: member.name,
      role: member.revealedRole,
      image: member.image,
      alt: member.alt,
      source: 'team',
    };
  });
}

/** A run of dossier text. A `trigger` segment is rendered by the page as a shard trigger. */
export interface DossierSegment {
  kind: 'text' | 'trigger';
  text: string;
}

export interface DossierEntry {
  heading: (typeof DOSSIER_HEADINGS)[number];
  segments: readonly DossierSegment[];
}

export interface DossierShardTrigger {
  /** Shard (panel) id this trigger opens. */
  shardId: 'the-wolf' | 'the-denial';
  /** Accessible name of the trigger. */
  label: string;
}

export interface LightbearerDossier {
  id: LightbearerId;
  /** Empty for Elias: his file has no headings. */
  entries: readonly DossierEntry[];
  investigatorNote: string;
}

export const ENTRY_PLACEHOLDER = '[ Entry to be typed in. ]';
export const NOTE_PLACEHOLDER = '[ Note to be written in. ]';
export const ELIAS_NOTE = 'Nobody has anything on him.';

/** Shard triggers hidden in dossiers, keyed by lightbearer id and heading. */
export const DOSSIER_TRIGGERS: Readonly<Record<string, DossierShardTrigger>> = {
  'dmitri:Known for': { shardId: 'the-wolf', label: 'volk' },
  'tosin:The story': { shardId: 'the-denial', label: 'Not yet.' },
};

function plain(text: string): readonly DossierSegment[] {
  return [{ kind: 'text', text }];
}

function entriesFor(id: LightbearerId): readonly DossierEntry[] {
  return DOSSIER_HEADINGS.map((heading): DossierEntry => {
    if (id === 'dmitri' && heading === 'Known for') {
      return {
        heading,
        segments: [
          { kind: 'text', text: '' },
          { kind: 'trigger', text: 'volk' },
          { kind: 'text', text: '' },
        ],
      };
    }
    if (id === 'tosin' && heading === 'The story') {
      return {
        heading,
        segments: [
          {
            kind: 'text',
            text: 'Every year on 6 June he asks the Shepherd if this is the year. Every year the answer is \u2018',
          },
          { kind: 'trigger', text: 'Not yet.' },
          { kind: 'text', text: '\u2019' },
        ],
      };
    }
    return { heading, segments: plain(ENTRY_PLACEHOLDER) };
  });
}

const ORDER_IDS: readonly LightbearerId[] = ORDER.map((o) => o.id);

export const LIGHTBEARER_DOSSIERS: readonly LightbearerDossier[] = ORDER_IDS.map(
  (id): LightbearerDossier =>
    id === 'elias'
      ? { id, entries: [], investigatorNote: ELIAS_NOTE }
      : { id, entries: entriesFor(id), investigatorNote: NOTE_PLACEHOLDER },
);

export function dossierFor(id: LightbearerId): LightbearerDossier {
  const d = LIGHTBEARER_DOSSIERS.find((x) => x.id === id);
  if (!d) throw new Error(`No dossier for lightbearer "${id}"`);
  return d;
}
