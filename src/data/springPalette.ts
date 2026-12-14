import type {NameCategoryId, SpringColorKey} from '../types/names';

export interface SpringSwatch {
  key: SpringColorKey;
  label: string;
  hex: string;
  // Unified vibrant Spring surfaces (identical in Day and Night modes — never darkened)
  cardBg: string;
  cardHover: string;
  cardBorder: string;
  accentText: string;
  accentBg: string;
}

export const SPRING_SWATCHES: Record<SpringColorKey, SpringSwatch> = {
  peach: {
    key: 'peach',
    label: 'خوخي دافئ',
    hex: '#FFB4A0',
    cardBg: 'bg-[#FFB4A0]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/65 dark:border-white/45',
    accentText: 'text-[#5C1A0A]',
    accentBg: 'bg-[#FFB4A0]',
  },
  lemon: {
    key: 'lemon',
    label: 'ليموني مشرق',
    hex: '#EEFF7C',
    cardBg: 'bg-[#EEFF7C]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/75 dark:border-white/45',
    accentText: 'text-[#2E3600]',
    accentBg: 'bg-[#EEFF7C]',
  },
  lavender: {
    key: 'lavender',
    label: 'خزامي ناعم',
    hex: '#D1BFF3',
    cardBg: 'bg-[#D1BFF3]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/70 dark:border-white/45',
    accentText: 'text-[#2D1956]',
    accentBg: 'bg-[#D1BFF3]',
  },
  butter: {
    key: 'butter',
    label: 'كريمي ربيعي',
    hex: '#FFFCCB',
    cardBg: 'bg-[#FFFCCB]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-[#E7DF86] dark:border-white/50',
    accentText: 'text-[#4A4300]',
    accentBg: 'bg-[#FFFCCB]',
  },
  meadow: {
    key: 'meadow',
    label: 'أخضر ربيعي',
    hex: '#BCDF45',
    cardBg: 'bg-[#BCDF45]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/65 dark:border-white/45',
    accentText: 'text-[#1D2C00]',
    accentBg: 'bg-[#BCDF45]',
  },
  sky: {
    key: 'sky',
    label: 'سماوي صافٍ',
    hex: '#76DDFF',
    cardBg: 'bg-[#76DDFF]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/70 dark:border-white/45',
    accentText: 'text-[#00354A]',
    accentBg: 'bg-[#76DDFF]',
  },
  sun: {
    key: 'sun',
    label: 'أصفر شمسي',
    hex: '#FFF653',
    cardBg: 'bg-[#FFF653]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-white/75 dark:border-white/45',
    accentText: 'text-[#3F3800]',
    accentBg: 'bg-[#FFF653]',
  },
  coral: {
    key: 'coral',
    label: 'مرجاني حي',
    hex: '#FA757A',
    cardBg: 'bg-[#FA757A]',
    cardHover: 'hover:brightness-[1.04]',
    cardBorder: 'border-white/60 dark:border-white/40',
    accentText: 'text-[#47080D]',
    accentBg: 'bg-[#FA757A]',
  },
  mist: {
    key: 'mist',
    label: 'أزرق نديّ',
    hex: '#B4E3E9',
    cardBg: 'bg-[#B4E3E9]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/70 dark:border-white/45',
    accentText: 'text-[#0A353D]',
    accentBg: 'bg-[#B4E3E9]',
  },
  olive: {
    key: 'olive',
    label: 'زيتوني ذهبي',
    hex: '#B4B600',
    cardBg: 'bg-[#B4B600]',
    cardHover: 'hover:brightness-[1.04]',
    cardBorder: 'border-white/55 dark:border-white/40',
    accentText: 'text-[#1F2100]',
    accentBg: 'bg-[#B4B600]',
  },
  blossom: {
    key: 'blossom',
    label: 'وردي زَهري',
    hex: '#FFDAE1',
    cardBg: 'bg-[#FFDAE1]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-white/75 dark:border-white/50',
    accentText: 'text-[#5A1023]',
    accentBg: 'bg-[#FFDAE1]',
  },
  tangerine: {
    key: 'tangerine',
    label: 'برتقالي متوهج',
    hex: '#F86C0D',
    cardBg: 'bg-[#F86C0D]',
    cardHover: 'hover:brightness-[1.05]',
    cardBorder: 'border-white/55 dark:border-white/40',
    accentText: 'text-[#290B00]',
    accentBg: 'bg-[#F86C0D]',
  },
};

export interface CategoryMeta {
  id: NameCategoryId;
  label: string;
  description: string;
  colorKey: SpringColorKey;
}

export const NAME_CATEGORIES: CategoryMeta[] = [
  {
    id: 'all',
    label: 'الكل',
    description: 'جميع الأسماء الحسنى الواردة في المبحث الرابع',
    colorKey: 'sky',
  },
  {
    id: 'essence',
    label: 'الذات والوحدانية',
    description: 'أسماء التفرد والقيومية والأولية والجمال',
    colorKey: 'lavender',
  },
  {
    id: 'mercy',
    label: 'الرحمة والودّ',
    description: 'أسماء الرحمة واللطف والبر والكرم والوداد',
    colorKey: 'peach',
  },
  {
    id: 'sovereignty',
    label: 'الملك والعظمة',
    description: 'أسماء العزة والجبروت والعلو والملك والحكم',
    colorKey: 'tangerine',
  },
  {
    id: 'knowledge',
    label: 'العلم والحكمة',
    description: 'أسماء الإحاطة والسمع والبصر والشهادة والرشد',
    colorKey: 'mist',
  },
  {
    id: 'creation',
    label: 'الخلق والرزق',
    description: 'أسماء الخلق والبارئ والرزق والهبة والإبداع',
    colorKey: 'meadow',
  },
  {
    id: 'forgiveness',
    label: 'المغفرة والحلم',
    description: 'أسماء العفو والتوبة والستر والصبر والحلم',
    colorKey: 'blossom',
  },
  {
    id: 'paired',
    label: 'الأسماء المقترنة',
    description: 'الأسماء المزدوجة التي تذكر متلازمة في كمال التصرف',
    colorKey: 'lemon',
  },
];
