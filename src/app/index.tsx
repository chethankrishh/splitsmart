import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Animated,
} from "react-native";
import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSplitter } from "../context/SplitterContext";
import { useBudget } from "../context/BudgetContext";
import { useTheme } from "../context/ThemeContext";
import { formatCurrency } from "../utils/currency";
import { today, startOfMonth, formatDate } from "../utils/date";
import { computeBalances } from "../utils/splitAlgorithm";
import { Radius, Spacing } from "../utils/theme";

const { width } = Dimensions.get("window");
const CARD_W = (width - Spacing.md * 2 - Spacing.sm) / 2;

// ─── greeting ─────────────────────────────────────────────────────────────────
function getGreeting() {
  const h = new Date().getHours();
  if (h >= 5 && h < 9)
    return {
      text: "Good morning",
      emoji: "🌅",
      sub: "Early start! Let's stay on track.",
    };
  if (h >= 9 && h < 12)
    return {
      text: "Good morning",
      emoji: "☀️",
      sub: "Have a productive day ahead.",
    };
  if (h >= 12 && h < 14)
    return {
      text: "Good afternoon",
      emoji: "🌤️",
      sub: "Hope lunch was great!",
    };
  if (h >= 14 && h < 17)
    return {
      text: "Good afternoon",
      emoji: "💼",
      sub: "Keep the momentum going.",
    };
  if (h >= 17 && h < 20)
    return {
      text: "Good evening",
      emoji: "🌇",
      sub: "Time to review your day.",
    };
  if (h >= 20 && h < 23)
    return {
      text: "Good evening",
      emoji: "🌙",
      sub: "Winding down? Check your splits.",
    };
  return {
    text: "Working late?",
    emoji: "🌃",
    sub: "SplitSmart never sleeps.",
  };
}

// ─── FadeIn ───────────────────────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  style?: any;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 400,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);
  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}

// ─── StatCard ─────────────────────────────────────────────────────────────────
function StatCard({
  value,
  label,
  icon,
  bg,
  sub,
  onPress,
}: {
  value: string;
  label: string;
  sub: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  bg: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const pi = () =>
    Animated.spring(scale, { toValue: 0.93, useNativeDriver: true }).start();
  const po = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
    }).start();
  return (
    <Animated.View style={{ transform: [{ scale }], width: CARD_W }}>
      <TouchableOpacity
        style={[s.statCard, { backgroundColor: bg }]}
        onPress={onPress}
        onPressIn={pi}
        onPressOut={po}
        activeOpacity={1}
      >
        <View style={s.statTop}>
          <View style={s.statIcon}>
            <Ionicons name={icon} size={16} color="#fff" />
          </View>
          <Text style={s.statSub}>{sub}</Text>
        </View>
        <Text style={s.statVal}>{value}</Text>
        <Text style={s.statLbl}>{label}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ─── ActionTile ───────────────────────────────────────────────────────────────
function ActionTile({
  icon,
  label,
  color,
  onPress,
  delay,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  color: string;
  onPress: () => void;
  delay: number;
}) {
  const { colors, shadow } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;
  const pi = () =>
    Animated.spring(scale, { toValue: 0.88, useNativeDriver: true }).start();
  const po = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
    }).start();
  return (
    <FadeIn delay={delay} style={{ flex: 1 }}>
      <Animated.View
        style={[
          { transform: [{ scale }] },
          shadow.sm,
          { flex: 1, borderRadius: Radius.xl },
        ]}
      >
        <TouchableOpacity
          style={[s.actionTile, { backgroundColor: colors.surface }]}
          onPress={onPress}
          onPressIn={pi}
          onPressOut={po}
          activeOpacity={1}
        >
          <View style={[s.actionIcon, { backgroundColor: color + "1E" }]}>
            <Ionicons name={icon} size={22} color={color} />
          </View>
          <Text style={[s.actionLbl, { color: colors.textSub }]}>{label}</Text>
        </TouchableOpacity>
      </Animated.View>
    </FadeIn>
  );
}

// ─── RecentRow ────────────────────────────────────────────────────────────────
function RecentRow({
  icon,
  iconBg,
  title,
  sub,
  amount,
  amountColor,
}: {
  icon: React.ComponentProps<typeof Ionicons>["name"];
  iconBg: string;
  title: string;
  sub: string;
  amount: string;
  amountColor: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={s.recentRow}>
      <View style={[s.recentIcon, { backgroundColor: iconBg }]}>
        <Ionicons name={icon} size={14} color="#fff" />
      </View>
      <View style={s.recentInfo}>
        <Text style={[s.recentTitle, { color: colors.text }]} numberOfLines={1}>
          {title}
        </Text>
        <Text style={[s.recentSub, { color: colors.textMuted }]}>{sub}</Text>
      </View>
      <Text style={[s.recentAmt, { color: amountColor }]}>{amount}</Text>
    </View>
  );
}

// ─── AnimatedBar ──────────────────────────────────────────────────────────────
function AnimatedBar({
  pct,
  color,
  trackColor,
}: {
  pct: number;
  color: string;
  trackColor: string;
}) {
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue: pct,
      duration: 900,
      delay: 300,
      useNativeDriver: false,
    }).start();
  }, [pct]);
  const w = anim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });
  return (
    <View style={[s.barTrack, { backgroundColor: trackColor }]}>
      <Animated.View
        style={[s.barFill, { width: w, backgroundColor: color }]}
      />
    </View>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const router = useRouter();
  const { colors, isDark, shadow, toggle } = useTheme();
  const { groups, expenses: splitterExpenses } = useSplitter();
  const { categories, expenses: budgetExpenses } = useBudget();

  const totalOwed = groups.reduce((sum, g) => {
    const bal = computeBalances(
      g.members,
      splitterExpenses.filter((e) => e.groupId === g.id),
    );
    return sum + bal.filter((b) => b.net > 0).reduce((a, b) => a + b.net, 0);
  }, 0);

  const monthStart = startOfMonth();
  const monthlySpend = budgetExpenses
    .filter((e) => e.date >= monthStart)
    .reduce((a, e) => a + e.amount, 0);
  const monthlyLimit = categories.reduce((a, c) => a + c.limit, 0);
  const budgetPct =
    monthlyLimit > 0
      ? Math.min(Math.round((monthlySpend / monthlyLimit) * 100), 100)
      : 0;
  const todaySpend = budgetExpenses
    .filter((e) => e.date === today())
    .reduce((a, e) => a + e.amount, 0);
  const recentSplit = [...splitterExpenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const recentBudget = [...budgetExpenses]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 3);
  const hasActivity = recentSplit.length > 0 || recentBudget.length > 0;
  const isEmpty = groups.length === 0 && budgetExpenses.length === 0;

  const { text: greetText, emoji, sub: greetSub } = getGreeting();
  const dateStr = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
  const barColor =
    budgetPct > 90
      ? colors.danger
      : budgetPct > 70
        ? colors.warning
        : colors.success;

  // pulsing hero blobs
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.14,
          duration: 3200,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 3200,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, []);

  // ── hero accent tints (always readable on the hero bg) ──
  const C = colors; // alias

  return (
    <View style={{ flex: 1, backgroundColor: C.bg }}>
      <StatusBar barStyle="light-content" backgroundColor={C.primary} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 44 }}
      >
        {/* ════ HERO ════ */}
        <View style={[s.hero, { backgroundColor: C.primary }]}>
          <Animated.View style={[s.blob1, { transform: [{ scale: pulse }] }]} />
          <Animated.View style={[s.blob2, { transform: [{ scale: pulse }] }]} />
          <View style={s.blob3} />

          <FadeIn delay={0}>
            <View style={s.heroTopRow}>
              <View>
                <Text style={[s.greetLine, { color: C.heroText }]}>
                  {greetText} {emoji}
                </Text>
                <Text style={[s.greetSub, { color: C.heroTextSub }]}>
                  {greetSub}
                </Text>
              </View>
              <TouchableOpacity
                style={[s.toggleBtn, { backgroundColor: "#00000022" }]}
                onPress={toggle}
              >
                <Ionicons
                  name={isDark ? "sunny" : "moon"}
                  size={17}
                  color={C.heroText}
                />
              </TouchableOpacity>
            </View>
          </FadeIn>

          <FadeIn delay={80}>
            <Text style={[s.appName, { color: C.heroText }]}>SplitSmart</Text>
            <Text style={[s.heroDate, { color: C.heroTextMuted }]}>
              {dateStr}
            </Text>
          </FadeIn>

          <FadeIn delay={160}>
            <View style={s.pillRow}>
              <View style={[s.pill, { backgroundColor: C.heroPillBg }]}>
                <Ionicons name="people" size={13} color={C.heroPillIcon1} />
                <Text style={[s.pillVal, { color: C.heroText }]}>
                  {groups.length}
                </Text>
                <Text style={[s.pillLbl, { color: C.heroTextSub }]}>
                  Groups
                </Text>
              </View>
              <View style={[s.pill, { backgroundColor: C.heroPillBg }]}>
                <Ionicons
                  name="cash-outline"
                  size={13}
                  color={C.heroPillIcon2}
                />
                <Text style={[s.pillVal, { color: C.heroPillVal2 }]}>
                  {formatCurrency(totalOwed)}
                </Text>
                <Text style={[s.pillLbl, { color: C.heroTextSub }]}>
                  Outstanding
                </Text>
              </View>
            </View>
          </FadeIn>
        </View>

        {/* ════ TODAY BANNER ════ */}
        <FadeIn delay={200} style={[s.px, { marginTop: Spacing.lg }]}>
          <View
            style={[s.todayCard, { backgroundColor: C.surface }, shadow.md]}
          >
            <View style={s.todayHalf}>
              <Text style={[s.todayLbl, { color: C.textMuted }]}>
                SPENT TODAY
              </Text>
              <Text style={[s.todayVal, { color: C.text }]}>
                {formatCurrency(todaySpend)}
              </Text>
            </View>
            <View style={[s.todayDivider, { backgroundColor: C.divider }]} />
            <View style={s.todayHalf}>
              <Text style={[s.todayLbl, { color: C.textMuted }]}>
                THIS MONTH
              </Text>
              <View
                style={{ flexDirection: "row", alignItems: "center", gap: 6 }}
              >
                <Text style={[s.todayVal, { color: C.text }]}>
                  {formatCurrency(monthlySpend)}
                </Text>
                {monthlyLimit > 0 && (
                  <View
                    style={[s.pctBadge, { backgroundColor: barColor + "28" }]}
                  >
                    <Text style={[s.pctBadgeTxt, { color: barColor }]}>
                      {budgetPct}%
                    </Text>
                  </View>
                )}
              </View>
            </View>
          </View>
        </FadeIn>

        {/* ════ STAT CARDS ════ */}
        <View style={[s.px, { marginTop: Spacing.lg }]}>
          <Text style={[s.sectionTitle, { color: C.text }]}>Overview</Text>
          <FadeIn delay={260}>
            <View style={s.cardGrid}>
              <StatCard
                value={String(groups.length)}
                label="Groups"
                sub="Splitter"
                icon="people"
                bg={C.card1}
                onPress={() => router.push("/splitter")}
              />
              <StatCard
                value={formatCurrency(totalOwed)}
                label="Outstanding"
                sub="Pending"
                icon="cash"
                bg={C.card2}
                onPress={() => router.push("/splitter")}
              />
              <StatCard
                value={formatCurrency(monthlySpend)}
                label="Monthly Spend"
                sub={
                  monthlyLimit > 0
                    ? `of ${formatCurrency(monthlyLimit)}`
                    : "No limit"
                }
                icon="pie-chart"
                bg={C.card3}
                onPress={() => router.push("/budget")}
              />
              <StatCard
                value={`${budgetPct}%`}
                label="Budget Used"
                sub="This month"
                icon="trending-up"
                bg={C.card4}
                onPress={() => router.push("/budget")}
              />
            </View>
          </FadeIn>
        </View>

        {/* ════ BUDGET BAR ════ */}
        {monthlyLimit > 0 && (
          <FadeIn delay={320} style={[s.px, { marginTop: Spacing.lg }]}>
            <View
              style={[s.budgetCard, { backgroundColor: C.surface }, shadow.sm]}
            >
              <View style={s.budgetTop}>
                <Text style={[s.budgetTitle, { color: C.text }]}>
                  Monthly Budget
                </Text>
                <TouchableOpacity onPress={() => router.push("/budget")}>
                  <Text style={[s.budgetLink, { color: C.primary }]}>
                    Details →
                  </Text>
                </TouchableOpacity>
              </View>
              <AnimatedBar
                pct={budgetPct}
                color={barColor}
                trackColor={C.trackBg}
              />
              <View style={s.budgetBottom}>
                <Text style={[s.budgetRemaining, { color: C.textSub }]}>
                  {formatCurrency(Math.max(0, monthlyLimit - monthlySpend))}{" "}
                  remaining
                </Text>
                <Text style={[s.budgetPct, { color: barColor }]}>
                  {budgetPct}% used
                </Text>
              </View>
            </View>
          </FadeIn>
        )}

        {/* ════ QUICK ACTIONS ════ */}
        <View style={[s.px, { marginTop: Spacing.lg }]}>
          <Text style={[s.sectionTitle, { color: C.text }]}>Quick Actions</Text>
          <View style={s.actionRow}>
            <ActionTile
              icon="add-circle"
              label="New Group"
              color={C.primary}
              delay={340}
              onPress={() => router.push("/splitter")}
            />
            <ActionTile
              icon="receipt"
              label="Split Bill"
              color={C.secondary}
              delay={380}
              onPress={() => router.push("/splitter")}
            />
            <ActionTile
              icon="trending-down"
              label="Log Spend"
              color={C.warning}
              delay={420}
              onPress={() => router.push("/budget/add-expense")}
            />
            <ActionTile
              icon="apps"
              label="Categories"
              color={C.accent}
              delay={460}
              onPress={() => router.push("/budget/categories")}
            />
          </View>
        </View>

        {/* ════ RECENT ACTIVITY ════ */}
        {hasActivity && (
          <FadeIn delay={500} style={[s.px, { marginTop: Spacing.lg }]}>
            <View style={s.sectionHeader}>
              <Text style={[s.sectionTitle, { color: C.text }]}>
                Recent Activity
              </Text>
              <TouchableOpacity onPress={() => router.push("/splitter")}>
                <Text style={[s.seeAll, { color: C.primary }]}>See all</Text>
              </TouchableOpacity>
            </View>
            <View
              style={[
                s.activityCard,
                { backgroundColor: C.surface },
                shadow.sm,
              ]}
            >
              {recentSplit.map((e, i) => (
                <View key={e.id}>
                  <RecentRow
                    icon="receipt-outline"
                    iconBg={C.card1}
                    title={e.description}
                    sub={formatDate(e.date)}
                    amount={formatCurrency(e.amount)}
                    amountColor={C.primary}
                  />
                  {(i < recentSplit.length - 1 || recentBudget.length > 0) && (
                    <View
                      style={[
                        s.divider,
                        { backgroundColor: C.divider, marginLeft: 60 },
                      ]}
                    />
                  )}
                </View>
              ))}
              {recentBudget.map((e, i) => {
                const cat = categories.find((c) => c.id === e.categoryId);
                return (
                  <View key={e.id}>
                    <RecentRow
                      icon={(cat?.icon as any) ?? "cash-outline"}
                      iconBg={cat?.color ?? C.card4}
                      title={e.description}
                      sub={`${cat?.name ?? "Uncategorised"} · ${formatDate(e.date)}`}
                      amount={`-${formatCurrency(e.amount)}`}
                      amountColor={C.danger}
                    />
                    {i < recentBudget.length - 1 && (
                      <View
                        style={[
                          s.divider,
                          { backgroundColor: C.divider, marginLeft: 60 },
                        ]}
                      />
                    )}
                  </View>
                );
              })}
              <TouchableOpacity
                style={[s.seeAllRow, { borderTopColor: C.divider }]}
                onPress={() => router.push("/splitter")}
              >
                <Text style={[s.seeAllTxt, { color: C.primary }]}>
                  View all activity
                </Text>
                <Ionicons name="arrow-forward" size={13} color={C.primary} />
              </TouchableOpacity>
            </View>
          </FadeIn>
        )}

        {/* ════ EMPTY STATE ════ */}
        {isEmpty && (
          <FadeIn delay={280} style={s.emptyWrap}>
            <View style={[s.emptyCircle, { backgroundColor: C.primaryMuted }]}>
              <Ionicons name="sparkles" size={40} color={C.primary} />
            </View>
            <Text style={[s.emptyTitle, { color: C.text }]}>
              Everything starts here!
            </Text>
            <Text style={[s.emptySub, { color: C.textSub }]}>
              Create a group to split bills, or add categories to track your
              budget.
            </Text>
            <View style={s.emptyBtns}>
              <TouchableOpacity
                style={[s.emptyBtn, { backgroundColor: C.primary }]}
                onPress={() => router.push("/splitter")}
              >
                <Ionicons name="people-outline" size={16} color="#fff" />
                <Text style={s.emptyBtnTxt}>New Group</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[s.emptyBtnOut, { borderColor: C.primary }]}
                onPress={() => router.push("/budget/categories")}
              >
                <Ionicons name="apps-outline" size={16} color={C.primary} />
                <Text style={[s.emptyBtnTxt, { color: C.primary }]}>
                  Add Category
                </Text>
              </TouchableOpacity>
            </View>
          </FadeIn>
        )}
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  px: { paddingHorizontal: Spacing.md },

  // Hero — all text colors injected inline from theme tokens
  hero: {
    paddingTop: 54,
    paddingBottom: 28,
    paddingHorizontal: Spacing.md,
    overflow: "hidden",
  },
  blob1: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#ffffff08",
    top: -90,
    right: -60,
  },
  blob2: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#ffffff06",
    top: 20,
    right: 80,
  },
  blob3: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#00000012",
    bottom: -20,
    left: 20,
  },
  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  greetLine: { fontSize: 14, fontWeight: "600" },
  greetSub: { fontSize: 12, marginTop: 2 },
  toggleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  appName: {
    fontSize: 36,
    fontWeight: "900",
    marginTop: 14,
    letterSpacing: -0.5,
  },
  heroDate: { fontSize: 12, marginTop: 4 },
  pillRow: { flexDirection: "row", gap: 10, marginTop: 20 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: Radius.lg,
    paddingHorizontal: 14,
    paddingVertical: 10,
    flex: 1,
  },
  pillVal: { fontSize: 17, fontWeight: "400" },
  pillLbl: { fontSize: 11, marginLeft: 2 },

  // Today
  todayCard: {
    borderRadius: Radius.xl,
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
  },
  todayHalf: { flex: 1, alignItems: "center" },
  todayDivider: { width: 1, height: 44 },
  todayLbl: { fontSize: 10, fontWeight: "700", letterSpacing: 0.6 },
  todayVal: { fontSize: 22, fontWeight: "400", marginTop: 4 },
  pctBadge: {
    borderRadius: Radius.full,
    paddingHorizontal: 7,
    paddingVertical: 2,
  },
  pctBadgeTxt: { fontSize: 12, fontWeight: "500" },

  // Stat cards — text always white on colored bg
  cardGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  statCard: { borderRadius: Radius.xl, padding: Spacing.md },
  statTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  statIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: "#ffffff22",
    alignItems: "center",
    justifyContent: "center",
  },
  statSub: { color: "#ffffffAA", fontSize: 10, fontWeight: "500" },
  statVal: { color: "#ffffff", fontSize: 22, fontWeight: "400" },
  statLbl: {
    color: "#ffffffCC",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 3,
  },

  // Budget bar
  budgetCard: { borderRadius: Radius.xl, padding: Spacing.md },
  budgetTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  budgetTitle: { fontSize: 15, fontWeight: "700" },
  budgetLink: { fontSize: 13, fontWeight: "600" },
  barTrack: { height: 10, borderRadius: 5, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 5 },
  budgetBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  budgetRemaining: { fontSize: 13, fontWeight: "400" },
  budgetPct: { fontSize: 13, fontWeight: "500" },

  // Actions
  sectionTitle: { fontSize: 16, fontWeight: "700", marginBottom: Spacing.sm },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  seeAll: { fontSize: 13, fontWeight: "600" },
  actionRow: { flexDirection: "row", gap: Spacing.sm },
  actionTile: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 14,
    borderRadius: Radius.xl,
    gap: 8,
  },
  actionIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLbl: { fontSize: 11, fontWeight: "700" },

  // Activity
  activityCard: { borderRadius: Radius.xl, overflow: "hidden" },
  recentRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: 11,
  },
  recentIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  recentInfo: { flex: 1 },
  recentTitle: { fontSize: 14, fontWeight: "600" },
  recentSub: { fontSize: 11, marginTop: 2 },
  recentAmt: { fontSize: 15, fontWeight: "400", marginLeft: 8 },
  divider: { height: 1 },
  seeAllRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  seeAllTxt: { fontSize: 13, fontWeight: "700" },

  // Empty
  emptyWrap: {
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
    marginTop: 40,
    paddingBottom: 20,
  },
  emptyCircle: {
    width: 92,
    height: 92,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  emptyTitle: { fontSize: 22, fontWeight: "800", textAlign: "center" },
  emptySub: { textAlign: "center", fontSize: 14, lineHeight: 21, marginTop: 8 },
  emptyBtns: { flexDirection: "row", gap: Spacing.sm, marginTop: Spacing.lg },
  emptyBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: Radius.full,
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  emptyBtnOut: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderRadius: Radius.full,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 2,
  },
  emptyBtnTxt: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
