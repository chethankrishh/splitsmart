// ─── Brand tokens (mode-independent) ─────────────────────────────────────────
export const Brand = {
  violet:      '#7C3AED',
  violetDark:  '#6D28D9',
  violetDeep:  '#5B21B6',
  violetLight: '#EDE9FE',

  cyan:        '#06B6D4',
  cyanBright:  '#22D3EE',
  cyanDark:    '#0891B2',
  cyanDeep:    '#164E63',
  cyanLight:   '#ECFEFF',

  rose:        '#F43F5E',
  roseLight:   '#FFF1F2',

  emerald:     '#10B981',
  emeraldLight:'#ECFDF5',

  amber:       '#F59E0B',
  amberLight:  '#FFFBEB',

  sky:         '#0EA5E9',
  skyLight:    '#F0F9FF',

  purple:      '#8B5CF6',
  purpleLight: '#F5F3FF',

  teal:        '#0D9488',
  tealLight:   '#F0FDFA',
};

export const CategoryColors = [
  '#7C3AED', '#F43F5E', '#10B981', '#0EA5E9',
  '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6',
];

export const Radius = {
  xs: 6, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32, full: 999,
};

export const Spacing = {
  xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48,
};

export const Typography = {
  xs:   { fontSize: 11, lineHeight: 16 },
  sm:   { fontSize: 13, lineHeight: 18 },
  base: { fontSize: 15, lineHeight: 22 },
  md:   { fontSize: 17, lineHeight: 24 },
  lg:   { fontSize: 20, lineHeight: 28 },
  xl:   { fontSize: 24, lineHeight: 32 },
  xxl:  { fontSize: 30, lineHeight: 38 },
  xxxl: { fontSize: 36, lineHeight: 44 },
};

// ─── LIGHT palette ────────────────────────────────────────────────────────────
export const LightColors = {
  // Primary — rich violet
  primary:        Brand.violet,
  primaryDark:    Brand.violetDark,
  primaryDeep:    Brand.violetDeep,
  primaryMuted:   Brand.violetLight,

  // Hero tints — on violet hero background
  heroText:       '#FFFFFF',
  heroTextSub:    '#DDD6FE',   // readable light lavender on violet
  heroTextMuted:  '#C4B5FD',   // secondary info on violet
  heroPillBg:     '#ffffff20',
  heroPillIcon1:  '#DDD6FE',
  heroPillIcon2:  '#FCA5A5',
  heroPillVal2:   '#FCA5A5',

  secondary:      Brand.rose,
  secondaryMuted: Brand.roseLight,

  success:        Brand.emerald,
  successMuted:   Brand.emeraldLight,

  warning:        Brand.amber,
  warningMuted:   Brand.amberLight,

  danger:         Brand.rose,
  dangerMuted:    Brand.roseLight,

  info:           Brand.sky,
  infoMuted:      Brand.skyLight,

  accent:         Brand.purple,
  accentMuted:    Brand.purpleLight,

  accentOrange:   Brand.amber,
  accentPurple:   Brand.purple,
  accentBlue:     Brand.sky,
  accentPink:     '#EC4899',
  accentGreen:    Brand.emerald,

  // Surfaces
  bg:             '#F5F5FF',
  bgElevated:     '#EDEDFC',
  surface:        '#FFFFFF',
  surfaceRaised:  '#FAFAFF',
  overlay:        '#00000066',

  // Borders
  border:         '#E4E4F0',
  borderStrong:   '#C4C4DC',
  divider:        '#EBEBF5',

  // Track background for progress bars
  trackBg:        '#E4E4F0',

  // Text — WCAG AA minimum 4.5:1 on white
  text:           '#111118',
  textSecondary:  '#2D2D3A',
  textSub:        '#5A5A72',
  textMuted:      '#8A8AA8',
  textInverse:    '#FFFFFF',

  // Stat cards
  card1: '#7C3AED',
  card2: '#F43F5E',
  card3: '#0D9488',
  card4: '#D97706',

  // Tab
  tabBarBg:       '#FFFFFF',
  tabBarBorder:   'transparent',
  tabIconActive:  Brand.violet,
  tabIconInactive:'#9999B3',
  tabActivePill:  Brand.violetLight,
};

// ─── DARK palette ─────────────────────────────────────────────────────────────
export const DarkColors = {
  // Primary — bright cyan (completely different from light violet → no purple muddiness)
  primary:        Brand.cyanBright,
  primaryDark:    Brand.cyan,
  primaryDeep:    Brand.cyanDark,
  primaryMuted:   '#0A2535',

  // Hero tints — on cyan hero background
  heroText:       '#FFFFFF',
  heroTextSub:    '#CFFAFE',   // readable light cyan on cyan hero
  heroTextMuted:  '#A5F3FC',
  heroPillBg:     '#ffffff18',
  heroPillIcon1:  '#CFFAFE',
  heroPillIcon2:  '#FCA5A5',
  heroPillVal2:   '#FCA5A5',

  secondary:      '#FB7185',
  secondaryMuted: '#3D0A14',

  success:        '#34D399',
  successMuted:   '#052E1C',

  warning:        '#FBBF24',
  warningMuted:   '#3A1A00',

  danger:         '#FB7185',
  dangerMuted:    '#3D0A14',

  info:           '#38BDF8',
  infoMuted:      '#092742',

  accent:         '#A78BFA',
  accentMuted:    '#1E103A',

  accentOrange:   '#FBBF24',
  accentPurple:   '#A78BFA',
  accentBlue:     '#38BDF8',
  accentPink:     '#F472B6',
  accentGreen:    '#34D399',

  // Surfaces — neutral dark blue-grey (no purple tint)
  bg:             '#0C0E14',
  bgElevated:     '#131620',
  surface:        '#181C28',
  surfaceRaised:  '#1F2435',
  overlay:        '#000000BB',

  // Borders
  border:         '#252D3D',
  borderStrong:   '#36415A',
  divider:        '#1A2030',

  // Track background — visible on dark surface
  trackBg:        '#252D3D',

  // Text — WCAG AA minimum 4.5:1 on dark surfaces
  text:           '#F0F4FF',   // near white with slight cool tint
  textSecondary:  '#C8D0E8',
  textSub:        '#8898B8',
  textMuted:      '#5A6880',
  textInverse:    '#0C0E14',

  // Stat cards — vivid enough to read white text
  card1: '#0891B2',   // deep cyan
  card2: '#E11D48',   // rose
  card3: '#0F766E',   // teal
  card4: '#D97706',   // amber

  // Tab
  tabBarBg:       '#0E1118',
  tabBarBorder:   'transparent',
  tabIconActive:  Brand.cyanBright,
  tabIconInactive:'#4A5568',
  tabActivePill:  '#0A2535',
};

export type ThemeColors = typeof LightColors;

// ─── Shadow factory ───────────────────────────────────────────────────────────
export function makeShadow(isDark: boolean) {
  const color = isDark ? '#000000' : '#7C3AED';
  return {
    sm: { shadowColor: color, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.35 : 0.08, shadowRadius: 6,  elevation: 3 },
    md: { shadowColor: color, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.45 : 0.12, shadowRadius: 12, elevation: 6 },
    lg: { shadowColor: color, shadowOffset: { width: 0, height: 8 }, shadowOpacity: isDark ? 0.55 : 0.16, shadowRadius: 20, elevation: 10 },
  };
}

// Backward compat
export const Colors = LightColors;
export const Shadow = makeShadow(false);
