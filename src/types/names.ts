export type SpringColorKey =
  | 'peach'
  | 'lemon'
  | 'lavender'
  | 'butter'
  | 'meadow'
  | 'sky'
  | 'sun'
  | 'coral'
  | 'mist'
  | 'olive'
  | 'blossom'
  | 'tangerine';

export type NameCategoryId =
  | 'all'
  | 'essence'
  | 'mercy'
  | 'sovereignty'
  | 'knowledge'
  | 'creation'
  | 'forgiveness'
  | 'paired';

export interface ExplanationSection {
  heading: string;
  body: string;
  quote?: string;
  source?: string;
}

export interface RelatedNameRef {
  id: string;
  label: string;
  relation: 'مقابل' | 'مقترن';
}

export interface DivineNameEntry {
  id: string;
  sortOrder: number;
  bookNumber: string;
  title: string;
  individualNames: string[];
  counterparts?: RelatedNameRef[];
  category: Exclude<NameCategoryId, 'all'>;
  pageRange: string;
  essence: string;
  verses: string[];
  sections: ExplanationSection[];
  spiritualFruit: string;
  colorKey: SpringColorKey;
}
