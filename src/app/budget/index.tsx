import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
  Dimensions,
} from "react-native";
import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useBudget } from "../../context/BudgetContext";
import { useTheme } from "../../context/ThemeContext";
import { useBudgetSummary } from "../../hooks/useBudgetSummary";
import { formatCurrency } from "../../utils/currency";
import { formatDate, today, startOfMonth } from "../../utils/date";
import { Fonts, Radius, Spacing } from "../../utils/theme";
import {
  AnimatedProgressBar,
  FadeSlideIn,
  ScalePress,
} from "../../components/common/AnimatedPrimitives";

const RING_SIZE = 160;
const RING_WIDTH = 18;
const HALF = RING_SIZE / 2;

// ─── Pure-RN ring chart (no SVG library needed) ───────────────────────────────
// Technique: two half-circle clips rotated to cover the percentage arc.
function RingChart({
  pct,
  color,
  trackColor,
  size = RING_SIZE,
  stroke = RING_WIDTH,
  children,
}: {
  pct: number;
  color: string;
  trackColor: string;
  size?: number;
  stroke?: number;
  children?: React.ReactNode;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: pct,
      duration: 1000,
      delay: 200,
      useNativeDriver: false,
    }).start();
  }, [pct]);

  // We rotate the right half-arc from 0 → min(pct,50)% × 3.6deg
  // and the left half-arc from 0 → max(pct-50,0)% × 3.6deg
  const rightDeg = anim.interpolate({
    inputRange: [0, 50],
    outputRange: ["0deg", "180deg"],
    extrapolate: "clamp",
  });
  const leftDeg = anim.interpolate({
    inputRange: [50, 100],
    outputRange: ["0deg", "180deg"],
    extrapolate: "clamp",
  });

  const half = size / 2;
  const inner = size - stroke * 2;

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {/* Track */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: half,
          borderWidth: stroke,
          borderColor: trackColor,
        }}
      />

      {/* Right half (0–50%) */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          overflow: "hidden",
          // clip to right half
          left: half,
        }}
      >
        <Animated.View
          style={{
            width: size,
            height: size,
            borderRadius: half,
            borderWidth: stroke,
            borderColor: color,
            position: "absolute",
            left: -half,
            transform: [{ rotate: rightDeg }],
            transformOrigin: `${half}px ${half}px`,
          }}
        />
      </View>

      {/* Left half (50–100%) */}
      <View
        style={{
          position: "absolute",
          width: size,
          height: size,
          overflow: "hidden",
          right: half,
        }}
      >
        <Animated.View
          style={{
            width: size,
            height: size,
            borderRadius: half,
            borderWidth: stroke,
            borderColor: color,
            position: "absolute",
            right: -half,
            transform: [{ rotate: leftDeg }],
            transformOrigin: `${half}px ${half}px`,
          }}
        />
      </View>

      {/* Inner content */}
      <View
        style={{
          width: inner,
          height: inner,
          borderRadius: inner / 2,
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
        }}
      >
        {children}
      </View>
    </View>
  );
}

// ─── category legend dot ──────────────────────────────────────────────────────
function LegendRow({
  color,
  name,
  pct,
}: {
  color: string;
  name: string;
  pct: number;
}) {
  const { colors } = useTheme();
  return (
    <View style={lgStyles.row}>
      <View style={[lgStyles.dot, { backgroundColor: color }]} />
      <Text style={[lgStyles.name, { color: colors.text }]} numberOfLines={1}>
        {name}
      </Text>
      <Text style={[lgStyles.pct, { color: colors.textMuted }]}>{pct}%</Text>
    </View>
  );
}
const lgStyles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
  dot: { width: 9, height: 9, borderRadius: 5 },
  name: { flex: 1, fontSize: 12, fontFamily: Fonts.medium },
  pct: { fontSize: 12, fontFamily: Fonts.semibold },
});

// ─── budget bar ───────────────────────────────────────────────────────────────
function BudgetBar({ pct, color }: { pct: number; color: string }) {
  const { colors } = useTheme();
  return (
    <View style={{ marginTop: 6 }}>
      <AnimatedProgressBar
        pct={pct}
        color={color}
        trackColor={colors.trackBg}
        height={8}
      />
    </View>
  );
}

// ─── section wrapper ──────────────────────────────────────────────────────────
function Section({
  title,
  colors,
  children,
}: {
  title: string;
  colors: any;
  children: React.ReactNode;
}) {
  return (
    <View style={{ marginBottom: Spacing.lg }}>
      <Text style={[styles.sectionTitle, { color: colors.text }]}>{title}</Text>
      <View
        style={[
          styles.card,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
      >
        {children}
      </View>
    </View>
  );
}

function CatRow({
  cat,
  colors,
  last,
}: {
  cat: any;
  colors: any;
  last: boolean;
}) {
  const pct = cat.percentUsed;
  const barColor =
    pct > 90 ? colors.danger : pct > 70 ? colors.warning : cat.color;
  return (
    <View>
      <View style={styles.catRow}>
        <View style={[styles.catDot, { backgroundColor: cat.color }]} />
        <Text style={[styles.catName, { color: colors.text }]}>{cat.name}</Text>
        <Text style={[styles.catSpent, { color: colors.text }]}>
          {formatCurrency(cat.spent)}
        </Text>
        <Text style={[styles.catLimit, { color: colors.textMuted }]}>
          / {formatCurrency(cat.limit)}
        </Text>
      </View>
      <BudgetBar pct={pct} color={barColor} />
      {!last && (
        <View style={[styles.divider, { backgroundColor: colors.divider }]} />
      )}
    </View>
  );
}

// ─── main screen ─────────────────────────────────────────────────────────────
export default function BudgetOverviewScreen() {
  const router = useRouter();
  const { colors, shadow } = useTheme();
  const { expenses } = useBudget();
  const monthlySummary = useBudgetSummary("monthly");
  const dailySummary = useBudgetSummary("daily");

  const todayExpenses = expenses.filter((e) => e.date === today());
  const todaySpend = todayExpenses.reduce((s, e) => s + e.amount, 0);
  const monthSpend = expenses
    .filter((e) => e.date >= startOfMonth())
    .reduce((s, e) => s + e.amount, 0);
  const totalLimit = monthlySummary.reduce((s, c) => s + c.limit, 0);
  const overallPct =
    totalLimit > 0
      ? Math.min(Math.round((monthSpend / totalLimit) * 100), 100)
      : 0;
  const ringColor =
    overallPct > 90
      ? colors.danger
      : overallPct > 70
        ? colors.warning
        : colors.success;

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar barStyle="light-content" />

      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerDecor} />
        <Text style={styles.headerTitle}>Budget Tracker</Text>
        <View style={styles.headerStats}>
          {[
            { label: "Today", val: formatCurrency(todaySpend) },
            { label: "This month", val: formatCurrency(monthSpend) },
            { label: "Limit", val: formatCurrency(totalLimit) },
          ].map((s, i) => (
            <View key={i} style={styles.headerStatWrap}>
              {i > 0 && <View style={styles.statDivider} />}
              <View style={styles.headerStat}>
                <Text style={styles.headerStatVal}>{s.val}</Text>
                <Text style={styles.headerStatLabel}>{s.label}</Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={{ padding: Spacing.md, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick action buttons */}
        <View style={styles.actions}>
          {[
            {
              label: "Log Expense",
              icon: "add-circle-outline" as const,
              color: colors.secondary,
              route: "/budget/add-expense",
            },
            {
              label: "Categories",
              icon: "apps-outline" as const,
              color: colors.accent,
              route: "/budget/categories",
            },
          ].map((btn) => (
            <View key={btn.label} style={{ flex: 1 }}>
              <ScalePress
                style={[
                  styles.actionBtn,
                  { backgroundColor: btn.color },
                  shadow.sm,
                ]}
                onPress={() => router.push(btn.route as any)}
                scaleTo={0.95}
              >
                <Ionicons name={btn.icon} size={18} color="#fff" />
                <Text style={styles.actionBtnText}>{btn.label}</Text>
              </ScalePress>
            </View>
          ))}
        </View>

        {/* ── Doughnut summary card ── */}
        {totalLimit > 0 && (
          <FadeSlideIn delay={100}>
            <View
              style={[
                styles.ringCard,
                { backgroundColor: colors.surface, borderColor: colors.border },
                shadow.md,
              ]}
            >
            <View style={styles.ringLeft}>
              <RingChart
                pct={overallPct}
                color={ringColor}
                trackColor={colors.trackBg}
              >
                <Text style={[styles.ringPct, { color: colors.text }]}>
                  {overallPct}%
                </Text>
                <Text style={[styles.ringLabel, { color: colors.textMuted }]}>
                  used
                </Text>
              </RingChart>
            </View>
            <View style={styles.ringRight}>
              <Text style={[styles.ringTitle, { color: colors.text }]}>
                Monthly Budget
              </Text>
              <Text style={[styles.ringSpent, { color: ringColor }]}>
                {formatCurrency(monthSpend)}
              </Text>
              <Text style={[styles.ringOf, { color: colors.textMuted }]}>
                of {formatCurrency(totalLimit)}
              </Text>
              <View
                style={[
                  styles.ringDivider,
                  { backgroundColor: colors.divider },
                ]}
              />
              {/* Per-category legend (top 4) */}
              {monthlySummary.slice(0, 4).map((cat) => (
                <LegendRow
                  key={cat.id}
                  color={cat.color}
                  name={cat.name}
                  pct={Math.round(cat.percentUsed)}
                />
              ))}
            </View>
          </View>
          </FadeSlideIn>
        )}

        {/* Monthly category bars */}
        {monthlySummary.length > 0 && (
          <Section title="Monthly Budgets" colors={colors}>
            {monthlySummary.map((cat, i) => (
              <CatRow
                key={cat.id}
                cat={cat}
                colors={colors}
                last={i === monthlySummary.length - 1}
              />
            ))}
          </Section>
        )}

        {/* Daily category bars */}
        {dailySummary.length > 0 && (
          <Section title="Daily Budgets" colors={colors}>
            {dailySummary.map((cat, i) => (
              <CatRow
                key={cat.id}
                cat={cat}
                colors={colors}
                last={i === dailySummary.length - 1}
              />
            ))}
          </Section>
        )}

        {/* Today's expenses */}
        {todayExpenses.length > 0 && (
          <Section title="Today's Transactions" colors={colors}>
            {todayExpenses.map((e, i) => (
              <View key={e.id}>
                <View style={styles.txRow}>
                  <Ionicons
                    name="ellipse"
                    size={8}
                    color={colors.primary}
                    style={{ marginTop: 5 }}
                  />
                  <View style={{ flex: 1, marginLeft: 8 }}>
                    <Text style={[styles.txDesc, { color: colors.text }]}>
                      {e.description}
                    </Text>
                    <Text style={[styles.txDate, { color: colors.textMuted }]}>
                      {formatDate(e.date)}
                    </Text>
                  </View>
                  <Text style={[styles.txAmt, { color: colors.danger }]}>
                    -{formatCurrency(e.amount)}
                  </Text>
                </View>
                {i < todayExpenses.length - 1 && (
                  <View
                    style={[
                      styles.divider,
                      { backgroundColor: colors.divider },
                    ]}
                  />
                )}
              </View>
            ))}
          </Section>
        )}

        {/* Empty state */}
        {monthlySummary.length === 0 && dailySummary.length === 0 && (
          <View style={styles.empty}>
            <View
              style={[
                styles.emptyIcon,
                { backgroundColor: colors.primaryMuted },
              ]}
            >
              <Ionicons name="wallet" size={36} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No budgets set up
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSub }]}>
              Add categories to track your spending.
            </Text>
            <TouchableOpacity
              style={[styles.emptyBtn, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/budget/categories")}
            >
              <Ionicons name="add" size={18} color="#fff" />
              <Text style={styles.emptyBtnText}>Add Category</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 56,
    paddingBottom: 22,
    paddingHorizontal: Spacing.md,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    overflow: "hidden",
  },
  headerDecor: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#ffffff20",
    top: -40,
    right: -20,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 26,
    fontFamily: Fonts.extrabold,
    marginBottom: 16,
  },
  headerStats: { flexDirection: "row", alignItems: "center" },
  headerStatWrap: { flex: 1, flexDirection: "row", alignItems: "center" },
  statDivider: { width: 1, height: 32, backgroundColor: "#ffffff44" },
  headerStat: { flex: 1, alignItems: "center" },
  headerStatVal: {
    color: "#fff",
    fontSize: 17,
    fontFamily: Fonts.bold,
    fontVariant: ["tabular-nums"],
  },
  headerStatLabel: { color: "#ffffffaa", fontSize: 11, fontFamily: Fonts.regular, marginTop: 2 },

  actions: { flexDirection: "row", gap: Spacing.sm, marginBottom: Spacing.lg },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 13,
    borderRadius: Radius.lg,
  },
  actionBtnText: { color: "#fff", fontFamily: Fonts.bold, fontSize: 14 },

  // Ring card
  ringCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    gap: Spacing.md,
  },
  ringLeft: { alignItems: "center", justifyContent: "center" },
  ringRight: { flex: 1 },
  ringTitle: { fontSize: 14, fontFamily: Fonts.bold, marginBottom: 4 },
  ringSpent: { fontSize: 22, fontFamily: Fonts.extrabold, fontVariant: ["tabular-nums"] },
  ringOf: { fontSize: 12, fontFamily: Fonts.regular, marginTop: 2, marginBottom: 8 },
  ringDivider: { height: 1, marginBottom: 8 },
  ringPct: { fontSize: 24, fontFamily: Fonts.extrabold, textAlign: "center", fontVariant: ["tabular-nums"] },
  ringLabel: { fontSize: 11, fontFamily: Fonts.regular, textAlign: "center", marginTop: 2 },

  sectionTitle: { fontSize: 16, fontFamily: Fonts.extrabold, marginBottom: Spacing.sm, letterSpacing: -0.2 },
  card: { borderRadius: Radius.xl, borderWidth: 1, padding: Spacing.md },
  divider: { height: 1, marginVertical: Spacing.sm },
  catRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  catDot: { width: 10, height: 10, borderRadius: 5 },
  catName: { flex: 1, fontSize: 14, fontFamily: Fonts.semibold },
  catSpent: { fontSize: 14, fontFamily: Fonts.bold, fontVariant: ["tabular-nums"] },
  catLimit: { fontSize: 12, fontFamily: Fonts.regular, fontVariant: ["tabular-nums"] },

  txRow: { flexDirection: "row", alignItems: "flex-start", paddingVertical: 2 },
  txDesc: { fontSize: 14, fontFamily: Fonts.semibold },
  txDate: { fontSize: 12, fontFamily: Fonts.regular, marginTop: 2 },
  txAmt: { fontSize: 15, fontFamily: Fonts.bold, fontVariant: ["tabular-nums"] },

  empty: { alignItems: "center", paddingTop: 60 },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  emptyTitle: { fontSize: 18, fontFamily: Fonts.bold },
  emptySub: {
    textAlign: "center",
    fontFamily: Fonts.regular,
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 24,
  },
  emptyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: Radius.full,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: Spacing.lg,
  },
  emptyBtnText: { color: "#fff", fontFamily: Fonts.bold, fontSize: 15 },
});
