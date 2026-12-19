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
// Crisp cool-slate canvas (#ECEEF8) gives pure white cards clear separation.
// Every text token meets WCAG AA (4.5:1+) on both surface and bg.
export const LightColors = {
  // Primary — rich violet
  primary:        Brand.violet,
  primaryDark:    Brand.violetDark,
  primaryDeep:    Brand.violetDeep,
  primaryMuted:   '#E6DFFE',

  // Hero tints — crisp contrast on violet hero background
  heroText:       '#FFFFFF',
  heroTextSub:    '#F5F3FF',
  heroTextMuted:  '#DDD6FE',
  heroPillBg:     '#ffffff26',
  heroPillIcon1:  '#EDE9FE',
  heroPillIcon2:  '#FFFFFF',
  heroPillVal2:   '#FFFFFF',

  secondary:      '#E11D48',
  secondaryMuted: '#FFE4E6',

  success:        '#059669',
  successMuted:   '#D1FAE5',

  warning:        '#D97706',
  warningMuted:   '#FEF3C7',

  danger:         '#E11D48',
  dangerMuted:    '#FFE4E6',

  info:           '#0284C7',
  infoMuted:      '#E0F2FE',

  accent:         '#6D28D9',
  accentMuted:    '#EDE9FE',

  accentOrange:   '#D97706',
  accentPurple:   '#6D28D9',
  accentBlue:     '#0284C7',
  accentPink:     '#DB2777',
  accentGreen:    '#059669',

  // Surfaces — distinct layered elevation
  bg:             '#ECEEF8',
  bgElevated:     '#E2E5F4',
  surface:        '#FFFFFF',
  surfaceRaised:  '#FFFFFF',
  overlay:        '#0F111A80',

  // Borders — crisp separation
  border:         '#D2D6E8',
  borderStrong:   '#AEB5D2',
  divider:        '#E4E7F2',

  // Track background for progress bars
  trackBg:        '#DCE0F0',

  // Text — WCAG AA+ contrast on both #FFFFFF and #ECEEF8
  text:           '#0F111A',
  textSecondary:  '#1E2235',
  textSub:        '#434966',
  textMuted:      '#5B6180',
  textInverse:    '#FFFFFF',

  // Stat cards — deep saturated tones for crisp white text
  card1: '#6D28D9',
  card2: '#E11D48',
  card3: '#0F766E',
  card4: '#B45309',

  // Tab
  tabBarBg:       '#FFFFFF',
  tabBarBorder:   '#D2D6E8',
  tabIconActive:  Brand.violetDark,
  tabIconInactive:'#5B6180',
  tabActivePill:  '#EDE9FE',
};

// ─── DARK palette ─────────────────────────────────────────────────────────────
// Deep midnight-slate layers (#0B0D14 → #161B28 → #1E2536) paired with bold
// crimson-rose accents (#E11D48 / #FB7185). All text tokens pass WCAG AA+.
export const DarkColors = {
  primary:        '#E11D48',   // bold crimson rose hero
  primaryDark:    '#BE123C',
  primaryDeep:    '#9F1239',
  primaryMuted:   '#3B1322',   // deep rose tint for muted badges

  // Hero tints — crisp white text on crimson
  heroText:       '#FFFFFF',
  heroTextSub:    '#FFE4E6',
  heroTextMuted:  '#FECDD3',
  heroPillBg:     '#ffffff22',
  heroPillIcon1:  '#FFE4E6',
  heroPillIcon2:  '#FFFFFF',
  heroPillVal2:   '#FFFFFF',

  secondary:      '#FB923C',
  secondaryMuted: '#3B1E08',

  success:        '#34D399',
  successMuted:   '#0B2E22',

  warning:        '#FBBF24',
  warningMuted:   '#332206',

  danger:         '#FB7185',
  dangerMuted:    '#3B1322',

  info:           '#60A5FA',
  infoMuted:      '#132744',

  accent:         '#A78BFA',
  accentMuted:    '#261B47',

  accentOrange:   '#FB923C',
  accentPurple:   '#A78BFA',
  accentBlue:     '#60A5FA',
  accentPink:     '#F472B6',
  accentGreen:    '#34D399',

  // Surfaces — crisp midnight-slate elevation (clear card separation)
  bg:             '#0B0D14',   // deep midnight canvas
  bgElevated:     '#131722',
  surface:        '#161B28',   // clearly lifted cards
  surfaceRaised:  '#1E2536',   // modals / bottom sheets
  overlay:        '#000000B8',

  // Borders — subtle slate edges
  border:         '#2A3246',
  borderStrong:   '#3D4863',
  divider:        '#232A3C',

  // Progress bar track
  trackBg:        '#262E42',

  // Text — WCAG AA+ contrast on both #161B28 and #0B0D14
  text:           '#F8FAFC',   // crisp white
  textSecondary:  '#E2E8F0',
  textSub:        '#B6C2D9',
  textMuted:      '#8E9DB8',
  textInverse:    '#0B0D14',

  // Stat cards — rich jewel tones for high contrast white text
  card1: '#BE123C',   // deep rose
  card2: '#B45309',   // rich amber
  card3: '#0F766E',   // deep teal
  card4: '#6D28D9',   // deep violet

  // Tab bar
  tabBarBg:       '#0F131E',
  tabBarBorder:   '#2A3246',
  tabIconActive:  '#FB7185',
  tabIconInactive:'#8E9DB8',
  tabActivePill:  '#3B1322',
};

export type ThemeColors = typeof LightColors;

// ─── Shadow factory ───────────────────────────────────────────────────────────
export function makeShadow(isDark: boolean) {
  const color = isDark ? '#000000' : '#1E1B4B';
  return {
    sm: { shadowColor: color, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.32 : 0.08, shadowRadius: 6,  elevation: 3 },
    md: { shadowColor: color, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.42 : 0.12, shadowRadius: 12, elevation: 6 },
    lg: { shadowColor: color, shadowOffset: { width: 0, height: 8 }, shadowOpacity: isDark ? 0.50 : 0.16, shadowRadius: 20, elevation: 10 },
  };
}

// Backward compat
export const Colors = LightColors;
export const Shadow = makeShadow(false);
