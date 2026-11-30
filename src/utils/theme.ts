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
  heroPillIcon2:  '#FFFFFF',
  heroPillVal2:   '#FFFFFF',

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
// Primary: Crimson Rose #E11D48
// Philosophy: warm-dark surfaces (#1A1118) complement the rose primary.
// Text uses rose-tinted warm white (#FFF1F4) — harmonious, never clashing.
export const DarkColors = {
  primary:        '#E11D48',   // crimson rose — bold, warm, vivid on dark
  primaryDark:    '#BE123C',
  primaryDeep:    '#9F1239',
  primaryMuted:   '#2D0A18',   // dark rose tint for muted backgrounds

  // Hero tints — white text on crimson reads perfectly
  heroText:       '#FFFFFF',
  heroTextSub:    '#FECDD3',   // rose-100 — warm pink tint, readable on crimson
  heroTextMuted:  '#FDA4AF',   // rose-200
  heroPillBg:     '#ffffff18',
  heroPillIcon1:  '#FECDD3',
  heroPillIcon2:  '#FFFFFF',
  heroPillVal2:   '#FFFFFF',

  secondary:      '#FB923C',   // orange — warm complement to rose
  secondaryMuted: '#3A1200',

  success:        '#4ADE80',   // bright green — high contrast against dark
  successMuted:   '#052E1C',

  warning:        '#FBBF24',
  warningMuted:   '#3A1A00',

  danger:         '#FB7185',
  dangerMuted:    '#3D0A14',

  info:           '#60A5FA',
  infoMuted:      '#1E3A5F',

  accent:         '#C084FC',   // soft purple — harmonizes with rose
  accentMuted:    '#2D1248',

  accentOrange:   '#FB923C',
  accentPurple:   '#C084FC',
  accentBlue:     '#60A5FA',
  accentPink:     '#F472B6',
  accentGreen:    '#4ADE80',

  // Surfaces — warm-dark with slight rose tint (not cold blue/grey)
  bg:             '#110B0D',   // very dark warm-rose black
  bgElevated:     '#1A1114',
  surface:        '#201318',   // cards — warm dark
  surfaceRaised:  '#2A1A20',   // modals / sheets
  overlay:        '#000000CC',

  // Borders — rose-tinted dark
  border:         '#3A1D25',
  borderStrong:   '#4E2733',
  divider:        '#2A1520',

  // Progress bar track
  trackBg:        '#3A1D25',

  // Text — rose-tinted warm white. Harmonizes with crimson primary.
  text:           '#FFF1F4',   // rose-50 — warm white, easy on eyes
  textSecondary:  '#F4C2CC',   // rose-200
  textSub:        '#B07080',   // muted rose-grey — 4.5:1 on dark surface
  textMuted:      '#6B404A',   // deeper muted — labels, hints
  textInverse:    '#110B0D',

  // Stat cards — each vivid, clearly distinct
  card1: '#BE123C',   // deep rose
  card2: '#D97706',   // amber — warm complement
  card3: '#0F766E',   // teal — cool contrast
  card4: '#7C3AED',   // violet — cool complement

  // Tab bar
  tabBarBg:       '#160C10',
  tabBarBorder:   'transparent',
  tabIconActive:  '#E11D48',
  tabIconInactive:'#6B404A',
  tabActivePill:  '#2D0A18',
};

export type ThemeColors = typeof LightColors;

// ─── Shadow factory ───────────────────────────────────────────────────────────
export function makeShadow(isDark: boolean) {
  const color = isDark ? '#E11D48' : '#7C3AED';
  return {
    sm: { shadowColor: color, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.22 : 0.08, shadowRadius: 6,  elevation: 3 },
    md: { shadowColor: color, shadowOffset: { width: 0, height: 4 }, shadowOpacity: isDark ? 0.30 : 0.12, shadowRadius: 12, elevation: 6 },
    lg: { shadowColor: color, shadowOffset: { width: 0, height: 8 }, shadowOpacity: isDark ? 0.38 : 0.16, shadowRadius: 20, elevation: 10 },
  };
}

// Backward compat
export const Colors = LightColors;
export const Shadow = makeShadow(false);
