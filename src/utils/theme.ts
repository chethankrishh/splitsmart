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

export const Fonts = {
  regular:   'PlusJakartaSans_400Regular',
  medium:    'PlusJakartaSans_500Medium',
  semibold:  'PlusJakartaSans_600SemiBold',
  bold:      'PlusJakartaSans_700Bold',
  extrabold: 'PlusJakartaSans_800ExtraBold',
} as const;

export const Typography = {
  xs:   { fontSize: 11, lineHeight: 16, fontFamily: Fonts.regular },
  sm:   { fontSize: 13, lineHeight: 18, fontFamily: Fonts.regular },
  base: { fontSize: 15, lineHeight: 22, fontFamily: Fonts.regular },
  md:   { fontSize: 17, lineHeight: 24, fontFamily: Fonts.medium },
  lg:   { fontSize: 20, lineHeight: 28, fontFamily: Fonts.semibold },
  xl:   { fontSize: 24, lineHeight: 32, fontFamily: Fonts.bold },
  xxl:  { fontSize: 30, lineHeight: 38, fontFamily: Fonts.extrabold },
  xxxl: { fontSize: 36, lineHeight: 44, fontFamily: Fonts.extrabold },
};

// ─── LIGHT palette ────────────────────────────────────────────────────────────
// Refined "Alabaster & Iris-Indigo" SaaS palette (Stripe / Wise inspired).
export const LightColors = {
  // Primary — vibrant iris-indigo
  primary:        '#5B46F4',
  primaryDark:    '#4834D4',
  primaryDeep:    '#3826B0',
  primaryMuted:   '#EAE7FE',

  // Hero tints — crisp contrast on iris-indigo hero
  heroText:       '#FFFFFF',
  heroTextSub:    '#E4E0FF',
  heroTextMuted:  '#CBC4FF',
  heroPillBg:     '#ffffff26',
  heroPillIcon1:  '#D6D0FF',
  heroPillIcon2:  '#5EEAD4',
  heroPillVal2:   '#FFFFFF',

  secondary:      '#0D9488',   // crisp fintech teal
  secondaryMuted: '#CCFBF1',

  success:        '#059669',
  successMuted:   '#D1FAE5',

  warning:        '#D97706',
  warningMuted:   '#FEF3C7',

  danger:         '#E11D48',
  dangerMuted:    '#FFE4E6',

  info:           '#0284C7',
  infoMuted:      '#E0F2FE',

  accent:         '#7C3AED',
  accentMuted:    '#EDE9FE',

  accentOrange:   '#D97706',
  accentPurple:   '#7C3AED',
  accentBlue:     '#0284C7',
  accentPink:     '#DB2777',
  accentGreen:    '#059669',

  // Surfaces — soft alabaster canvas + pure white cards
  bg:             '#F3F4FA',
  bgElevated:     '#E8EAF5',
  surface:        '#FFFFFF',
  surfaceRaised:  '#FFFFFF',
  overlay:        '#090A0F80',

  // Borders — subtle iris-tinted hairlines
  border:         '#DFE2F2',
  borderStrong:   '#BDC3DF',
  divider:        '#EAEDF7',

  // Track background for progress bars
  trackBg:        '#E2E5F3',

  // Text — WCAG AA+ contrast
  text:           '#0F1222',
  textSecondary:  '#1E243B',
  textSub:        '#4A5270',
  textMuted:      '#6B7394',
  textInverse:    '#FFFFFF',

  // Stat cards — vibrant, distinct fintech jewel tones
  card1: '#5B46F4',   // iris indigo
  card2: '#0891B2',   // deep cyan-teal
  card3: '#059669',   // emerald mint
  card4: '#D97706',   // warm amber

  // Tab
  tabBarBg:       '#FFFFFF',
  tabBarBorder:   '#DFE2F2',
  tabIconActive:  '#5B46F4',
  tabIconInactive:'#6B7394',
  tabActivePill:  '#EAE7FE',
};

// ─── DARK palette ─────────────────────────────────────────────────────────────
// Sleek "Carbon Midnight & Electric Violet-Teal" SaaS palette (Linear / Raycast).
export const DarkColors = {
  primary:        '#6D5DFB',   // luminous electric violet
  primaryDark:    '#5B46F4',
  primaryDeep:    '#4338CA',
  primaryMuted:   '#221F4B',   // deep violet tint

  // Hero tints — crisp white & aqua-teal on electric violet
  heroText:       '#FFFFFF',
  heroTextSub:    '#E4E0FF',
  heroTextMuted:  '#CBC4FF',
  heroPillBg:     '#ffffff20',
  heroPillIcon1:  '#D6D0FF',
  heroPillIcon2:  '#2DD4BF',
  heroPillVal2:   '#FFFFFF',

  secondary:      '#2DD4BF',   // luminous aqua-teal
  secondaryMuted: '#0A2E2B',

  success:        '#34D399',   // mint green
  successMuted:   '#063829',

  warning:        '#FBBF24',
  warningMuted:   '#3B2504',

  danger:         '#FB7185',   // soft coral
  dangerMuted:    '#3F101E',

  info:           '#38BDF8',
  infoMuted:      '#0B2E47',

  accent:         '#A78BFA',   // soft lavender
  accentMuted:    '#281D4D',

  accentOrange:   '#FB923C',
  accentPurple:   '#A78BFA',
  accentBlue:     '#38BDF8',
  accentPink:     '#F472B6',
  accentGreen:    '#34D399',

  // Surfaces — true sleek carbon-midnight layers
  bg:             '#090A0F',   // deep carbon canvas
  bgElevated:     '#10121C',
  surface:        '#141724',   // elevated dark card
  surfaceRaised:  '#1B1F30',   // modals / bottom sheets
  overlay:        '#020308CC',

  // Borders — crisp carbon-slate hairlines
  border:         '#23283D',
  borderStrong:   '#343C59',
  divider:        '#1C2133',

  // Progress bar track
  trackBg:        '#22283D',

  // Text — WCAG AA+ contrast on #141724 & #090A0F
  text:           '#F8FAFC',
  textSecondary:  '#E2E8F0',
  textSub:        '#9CA8C2',
  textMuted:      '#7F8CA8',
  textInverse:    '#090A0F',

  // Stat cards — deep saturated jewel tones
  card1: '#4C3DD9',   // deep iris
  card2: '#0E7490',   // deep teal-cyan
  card3: '#047857',   // deep emerald
  card4: '#B45309',   // deep amber

  // Tab bar
  tabBarBg:       '#0D0F18',
  tabBarBorder:   '#23283D',
  tabIconActive:  '#8B7FFF',
  tabIconInactive:'#7F8CA8',
  tabActivePill:  '#221F4B',
};

export type ThemeColors = typeof LightColors;

// ─── Shadow factory ───────────────────────────────────────────────────────────
export function makeShadow(isDark: boolean) {
  const color = isDark ? '#000000' : '#0F172A';
  return {
    sm: { shadowColor: color, shadowOffset: { width: 0, height: 2 }, shadowOpacity: isDark ? 0.35 : 0.06, shadowRadius: 8,  elevation: 3 },
    md: { shadowColor: color, shadowOffset: { width: 0, height: 6 }, shadowOpacity: isDark ? 0.45 : 0.09, shadowRadius: 14, elevation: 6 },
    lg: { shadowColor: color, shadowOffset: { width: 0, height: 10 }, shadowOpacity: isDark ? 0.55 : 0.14, shadowRadius: 22, elevation: 10 },
  };
}

// Backward compat
export const Colors = LightColors;
export const Shadow = makeShadow(false);
