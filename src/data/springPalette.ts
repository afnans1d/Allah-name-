import type {NameCategoryId, SpringColorKey} from '../types/names';

export interface SpringSwatch {
  key: SpringColorKey;
  label: string;
  hex: string;
  // Vibrant, joyful iOS 2026 colors that stay rich & alive on both #FFFFFF and #000000
  cardBg: string;
  cardHover: string;
  cardBorder: string;
  accentText: string;
  accentBg: string;
  pillBg: string;
  verseBg: string;
  verseBorder: string;
}

export const SPRING_SWATCHES: Record<SpringColorKey, SpringSwatch> = {
  peach: {
    key: 'peach',
    label: 'خوخي دافئ',
    hex: '#FFA88C',
    cardBg: 'bg-[#FFA88C]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/50 dark:border-white/35',
    accentText: 'text-[#5C1907]',
    accentBg: 'bg-[#FFA88C]',
    pillBg: 'bg-[#FFF0EA] dark:bg-[#2A1713]',
    verseBg: 'bg-[#FFF4EF] dark:bg-[#221310]',
    verseBorder: 'border-[#FFA88C]/55 dark:border-[#FFA88C]/35',
  },
  lemon: {
    key: 'lemon',
    label: 'ليموني مشرق',
    hex: '#E5F76E',
    cardBg: 'bg-[#E5F76E]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-white/60 dark:border-white/35',
    accentText: 'text-[#2D3600]',
    accentBg: 'bg-[#E5F76E]',
    pillBg: 'bg-[#F8FCE5] dark:bg-[#22260D]',
    verseBg: 'bg-[#FAFDED] dark:bg-[#1B1F0A]',
    verseBorder: 'border-[#C8DA42]/60 dark:border-[#E5F76E]/35',
  },
  lavender: {
    key: 'lavender',
    label: 'خزامي ناعم',
    hex: '#C8B0FF',
    cardBg: 'bg-[#C8B0FF]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/55 dark:border-white/35',
    accentText: 'text-[#2A135C]',
    accentBg: 'bg-[#C8B0FF]',
    pillBg: 'bg-[#F2ECFF] dark:bg-[#1F1733]',
    verseBg: 'bg-[#F6F2FF] dark:bg-[#19122A]',
    verseBorder: 'border-[#B494FF]/55 dark:border-[#C8B0FF]/35',
  },
  butter: {
    key: 'butter',
    label: 'كريمي ربيعي',
    hex: '#FFE985',
    cardBg: 'bg-[#FFE985]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-white/65 dark:border-white/35',
    accentText: 'text-[#4D3800]',
    accentBg: 'bg-[#FFE985]',
    pillBg: 'bg-[#FFF9E3] dark:bg-[#28220D]',
    verseBg: 'bg-[#FFFBEF] dark:bg-[#201B0A]',
    verseBorder: 'border-[#EBC83B]/60 dark:border-[#FFE985]/35',
  },
  meadow: {
    key: 'meadow',
    label: 'أخضر ربيعي',
    hex: '#92E66B',
    cardBg: 'bg-[#92E66B]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/55 dark:border-white/35',
    accentText: 'text-[#143B06]',
    accentBg: 'bg-[#92E66B]',
    pillBg: 'bg-[#EDFBEC] dark:bg-[#11240C]',
    verseBg: 'bg-[#F3FDF2] dark:bg-[#0E1D0A]',
    verseBorder: 'border-[#6FD144]/55 dark:border-[#92E66B]/35',
  },
  sky: {
    key: 'sky',
    label: 'سماوي صافٍ',
    hex: '#69C9FF',
    cardBg: 'bg-[#69C9FF]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/55 dark:border-white/35',
    accentText: 'text-[#003152]',
    accentBg: 'bg-[#69C9FF]',
    pillBg: 'bg-[#E6F6FF] dark:bg-[#0D2130]',
    verseBg: 'bg-[#EFF9FF] dark:bg-[#0A1A26]',
    verseBorder: 'border-[#4AB8FA]/55 dark:border-[#69C9FF]/35',
  },
  sun: {
    key: 'sun',
    label: 'أصفر شمسي',
    hex: '#FFDE47',
    cardBg: 'bg-[#FFDE47]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-white/60 dark:border-white/35',
    accentText: 'text-[#473300]',
    accentBg: 'bg-[#FFDE47]',
    pillBg: 'bg-[#FFF8DD] dark:bg-[#29200A]',
    verseBg: 'bg-[#FFFBEF] dark:bg-[#201908]',
    verseBorder: 'border-[#ECC21E]/60 dark:border-[#FFDE47]/35',
  },
  coral: {
    key: 'coral',
    label: 'مرجاني حي',
    hex: '#FF878E',
    cardBg: 'bg-[#FF878E]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/50 dark:border-white/35',
    accentText: 'text-[#52080F]',
    accentBg: 'bg-[#FF878E]',
    pillBg: 'bg-[#FFEBED] dark:bg-[#2E1417]',
    verseBg: 'bg-[#FFF3F4] dark:bg-[#241012]',
    verseBorder: 'border-[#FF6E77]/55 dark:border-[#FF878E]/35',
  },
  mist: {
    key: 'mist',
    label: 'أزرق نديّ',
    hex: '#7DE2E0',
    cardBg: 'bg-[#7DE2E0]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/55 dark:border-white/35',
    accentText: 'text-[#053B3B]',
    accentBg: 'bg-[#7DE2E0]',
    pillBg: 'bg-[#E6FAF9] dark:bg-[#0D2626]',
    verseBg: 'bg-[#EFFDFC] dark:bg-[#0A1F1F]',
    verseBorder: 'border-[#54CFCB]/55 dark:border-[#7DE2E0]/35',
  },
  olive: {
    key: 'olive',
    label: 'زيتوني ذهبي',
    hex: '#CBE04D',
    cardBg: 'bg-[#CBE04D]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/55 dark:border-white/35',
    accentText: 'text-[#242B00]',
    accentBg: 'bg-[#CBE04D]',
    pillBg: 'bg-[#F5F9DF] dark:bg-[#21250B]',
    verseBg: 'bg-[#F9FCEA] dark:bg-[#191D08]',
    verseBorder: 'border-[#AFC433]/60 dark:border-[#CBE04D]/35',
  },
  blossom: {
    key: 'blossom',
    label: 'وردي زَهري',
    hex: '#FFB6CF',
    cardBg: 'bg-[#FFB6CF]',
    cardHover: 'hover:brightness-[1.02]',
    cardBorder: 'border-white/60 dark:border-white/35',
    accentText: 'text-[#5C0D2C]',
    accentBg: 'bg-[#FFB6CF]',
    pillBg: 'bg-[#FFF0F5] dark:bg-[#2D1420]',
    verseBg: 'bg-[#FFF5F9] dark:bg-[#24101A]',
    verseBorder: 'border-[#FF92B7]/55 dark:border-[#FFB6CF]/35',
  },
  tangerine: {
    key: 'tangerine',
    label: 'برتقالي متوهج',
    hex: '#FF9E57',
    cardBg: 'bg-[#FF9E57]',
    cardHover: 'hover:brightness-[1.03]',
    cardBorder: 'border-white/50 dark:border-white/35',
    accentText: 'text-[#4A1C00]',
    accentBg: 'bg-[#FF9E57]',
    pillBg: 'bg-[#FFF1E5] dark:bg-[#2D180A]',
    verseBg: 'bg-[#FFF6EE] dark:bg-[#241308]',
    verseBorder: 'border-[#FF852E]/55 dark:border-[#FF9E57]/35',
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
