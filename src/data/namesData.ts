import {NAMES_PART_1A} from './namesPart1A';
import {NAMES_PART_1B1} from './namesPart1B1';
import {NAMES_PART_1B2} from './namesPart1B2';
import {NAMES_PART_1C1} from './namesPart1C1';
import {NAMES_PART_1C2} from './namesPart1C2';
import {NAMES_PART_2A1} from './namesPart2A1';
import {NAMES_PART_2A2} from './namesPart2A2';
import {NAMES_PART_2B1} from './namesPart2B1';
import {NAMES_PART_2B2} from './namesPart2B2';
import {NAMES_PART_2C1} from './namesPart2C1';
import {NAMES_PART_2C2} from './namesPart2C2';
import type {DivineNameEntry, SpringColorKey} from '../types/names';

const RAW_DIVINE_NAMES: DivineNameEntry[] = [
  ...NAMES_PART_1A,
  ...NAMES_PART_1B1,
  ...NAMES_PART_1B2,
  ...NAMES_PART_1C1,
  ...NAMES_PART_1C2,
  ...NAMES_PART_2A1,
  ...NAMES_PART_2A2,
  ...NAMES_PART_2B1,
  ...NAMES_PART_2B2,
  ...NAMES_PART_2C1,
  ...NAMES_PART_2C2,
];

const SPRING_COLOR_ORDER: SpringColorKey[] = [
  'lavender',
  'peach',
  'sky',
  'lemon',
  'blossom',
  'meadow',
  'sun',
  'mist',
  'tangerine',
  'butter',
  'coral',
  'olive',
];

// Assign maximally diverse non-repeating Spring colors so no two consecutive
// or grid-adjacent cards (in 2, 3, or 4 column layouts) repeat the same color.
function assignDiverseColors(entries: DivineNameEntry[]): DivineNameEntry[] {
  const counts: Record<SpringColorKey, number> = {
    peach: 0,
    lemon: 0,
    lavender: 0,
    butter: 0,
    meadow: 0,
    sky: 0,
    sun: 0,
    coral: 0,
    mist: 0,
    olive: 0,
    blossom: 0,
    tangerine: 0,
  };
  const assigned: SpringColorKey[] = [];

  return entries.map((entry, idx) => {
    const recentWindow = new Set(assigned.slice(Math.max(0, idx - 5), idx));
    const minCount = Math.min(...Object.values(counts));

    let chosen: SpringColorKey;
    if (!recentWindow.has(entry.colorKey) && counts[entry.colorKey] <= minCount + 1) {
      chosen = entry.colorKey;
    } else {
      const rotated = [
        ...SPRING_COLOR_ORDER.slice(idx % SPRING_COLOR_ORDER.length),
        ...SPRING_COLOR_ORDER.slice(0, idx % SPRING_COLOR_ORDER.length),
      ];
      const candidates = rotated.filter((c) => !recentWindow.has(c));
      candidates.sort((a, b) => counts[a] - counts[b]);
      chosen = candidates[0] ?? entry.colorKey;
    }

    counts[chosen] += 1;
    assigned.push(chosen);
    return chosen === entry.colorKey ? entry : {...entry, colorKey: chosen};
  });
}

export const ALL_DIVINE_NAMES: DivineNameEntry[] =
  assignDiverseColors(RAW_DIVINE_NAMES);

export const TOTAL_NAMES_COUNT = ALL_DIVINE_NAMES.reduce(
  (sum, entry) => sum + entry.individualNames.length,
  0,
);
