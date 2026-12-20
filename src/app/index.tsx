import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  useWindowDimensions,
  Animated,
  Easing,
  Modal,
  Platform,
} from "react-native";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSplitter } from "../context/SplitterContext";
import { useBudget } from "../context/BudgetContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import { formatCurrency } from "../utils/currency";
import { today, startOfMonth, formatDate } from "../utils/date";
import { computeBalances } from "../utils/splitAlgorithm";
import { Fonts, Radius, Spacing } from "../utils/theme";
import { PulseOrb, ScalePress } from "../components/common/AnimatedPrimitives";
import { openAppDownload } from "../components/common/WebInstallBanner";

// Responsive card width is computed inside Dashboard via useWindowDimensions()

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
        duration: 420,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 420,
        delay,
        easing: Easing.out(Easing.cubic),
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
  cardWidth,
  onPress,
}: {
  value: string;
  label: string;
  sub: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  bg: string;
  cardWidth: number;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  const pi = () =>
    Animated.spring(scale, { toValue: 0.94, useNativeDriver: true }).start();
  const po = () =>
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
    }).start();
  return (
    <Animated.View style={{ transform: [{ scale }], width: cardWidth }}>
      <TouchableOpacity
        style={[s.statCard, { backgroundColor: bg }]}
        onPress={onPress}
        onPressIn={pi}
        onPressOut={po}
        activeOpacity={1}
      >
        <View style={s.statTop}>
          <View style={s.statIcon}>
            <Ionicons name={icon} size={17} color="#fff" />
          </View>
          <View style={s.statSubPill}>
            <Text style={s.statSub}>{sub}</Text>
          </View>
        </View>
        <Text style={s.statVal} numberOfLines={1} adjustsFontSizeToFit>
          {value}
        </Text>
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
          style={[
            s.actionTile,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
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
  const { user, logout } = useAuth();
  const { groups, expenses: splitterExpenses } = useSplitter();
  const { categories, expenses: budgetExpenses } = useBudget();

  const firstName = user?.name?.split(" ")[0] ?? "";
  const [logoutModal, setLogoutModal] = useState(false);

  function handleLogout() {
    setLogoutModal(true);
  }

  function confirmLogout() {
    setLogoutModal(false);
    void logout();
  }

  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 640);
  const cardWidth = (contentWidth - Spacing.md * 2 - Spacing.sm) / 2;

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
  const monthlyLimit = categories
    .filter((c) => c.period === "monthly")
    .reduce((a, c) => a + c.limit, 0);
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
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 44 }}
      >
        {/* ════ HERO ════ */}
        <View style={[s.hero, { backgroundColor: C.primary }]}>
          <PulseOrb style={s.blob1} duration={4000} drift={10} />
          <PulseOrb style={s.blob2} duration={3400} drift={-8} />
          <View style={s.blob3} />

          <FadeIn delay={0}>
            <View style={s.heroTopRow}>
              <View>
                <Text style={[s.greetLine, { color: C.heroText }]}>
                  {greetText}
                  {firstName ? `, ${firstName}` : ""} {emoji}
                </Text>
                <Text style={[s.greetSub, { color: C.heroTextSub }]}>
                  {greetSub}
                </Text>
              </View>
              <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                {Platform.OS === "web" && (
                  <ScalePress
                    style={[s.appPillBtn, { backgroundColor: "#00000028" }]}
                    onPress={openAppDownload}
                    scaleTo={0.92}
                    accessibilityLabel="Download Android App"
                  >
                    <Ionicons
                      name="download-outline"
                      size={15}
                      color={C.heroText}
                    />
                    <Text style={[s.appPillTxt, { color: C.heroText }]}>
                      Get App
                    </Text>
                  </ScalePress>
                )}
                <ScalePress
                  style={[s.toggleBtn, { backgroundColor: "#00000022" }]}
                  onPress={toggle}
                  scaleTo={0.88}
                  accessibilityLabel="Toggle theme"
                >
                  <Ionicons
                    name={isDark ? "sunny" : "moon"}
                    size={17}
                    color={C.heroText}
                  />
                </ScalePress>
                <ScalePress
                  style={[s.toggleBtn, { backgroundColor: "#00000022" }]}
                  onPress={handleLogout}
                  scaleTo={0.88}
                  accessibilityLabel="Sign out"
                >
                  <Ionicons
                    name="log-out-outline"
                    size={17}
                    color={C.heroText}
                  />
                </ScalePress>
              </View>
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
                <View style={s.pillIconWrap}>
                  <Ionicons name="people" size={15} color={C.heroPillIcon1} />
                </View>
                <View style={s.pillTextWrap}>
                  <Text
                    style={[s.pillVal, { color: C.heroText }]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                  >
                    {groups.length}
                  </Text>
                  <Text
                    style={[s.pillLbl, { color: C.heroTextSub }]}
                    numberOfLines={1}
                  >
                    Groups
                  </Text>
                </View>
              </View>
              <View style={[s.pill, { backgroundColor: C.heroPillBg }]}>
                <View style={s.pillIconWrap}>
                  <Ionicons
                    name="cash-outline"
                    size={15}
                    color={C.heroPillIcon2}
                  />
                </View>
                <View style={s.pillTextWrap}>
                  <Text
                    style={[s.pillVal, { color: C.heroPillVal2 }]}
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    minimumFontScale={0.75}
                  >
                    {formatCurrency(totalOwed)}
                  </Text>
                  <Text
                    style={[s.pillLbl, { color: C.heroTextSub }]}
                    numberOfLines={1}
                  >
                    Outstanding
                  </Text>
                </View>
              </View>
            </View>
          </FadeIn>
        </View>

        {/* ════ TODAY BANNER ════ */}
        <FadeIn delay={200} style={[s.px, s.contentMax, { marginTop: -22 }]}>
          <View
            style={[
              s.todayCard,
              { backgroundColor: C.surface, borderColor: C.border },
              shadow.md,
            ]}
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
        <View style={[s.px, s.contentMax, { marginTop: Spacing.lg }]}>
          <Text style={[s.sectionTitle, { color: C.text }]}>Overview</Text>
          <FadeIn delay={260}>
            <View style={s.cardGrid}>
              <StatCard
                value={String(groups.length)}
                label="Groups"
                sub="Splitter"
                icon="people"
                bg={C.card1}
                cardWidth={cardWidth}
                onPress={() => router.push("/splitter")}
              />
              <StatCard
                value={formatCurrency(totalOwed)}
                label="Outstanding"
                sub="Pending"
                icon="cash"
                bg={C.card2}
                cardWidth={cardWidth}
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
                cardWidth={cardWidth}
                onPress={() => router.push("/budget")}
              />
              <StatCard
                value={`${budgetPct}%`}
                label="Budget Used"
                sub="This month"
                icon="trending-up"
                bg={C.card4}
                cardWidth={cardWidth}
                onPress={() => router.push("/budget")}
              />
            </View>
          </FadeIn>
        </View>

        {/* ════ BUDGET BAR ════ */}
        {monthlyLimit > 0 && (
          <FadeIn delay={320} style={[s.px, s.contentMax, { marginTop: Spacing.lg }]}>
            <View
              style={[
                s.budgetCard,
                { backgroundColor: C.surface, borderColor: C.border },
                shadow.sm,
              ]}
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
        <View style={[s.px, s.contentMax, { marginTop: Spacing.lg }]}>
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
          <FadeIn delay={500} style={[s.px, s.contentMax, { marginTop: Spacing.lg }]}>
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
                { backgroundColor: C.surface, borderColor: C.border },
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
              <ScalePress
                style={[s.emptyBtn, { backgroundColor: C.primary }]}
                onPress={() => router.push("/splitter")}
                scaleTo={0.95}
              >
                <Ionicons name="people-outline" size={16} color="#fff" />
                <Text style={s.emptyBtnTxt}>New Group</Text>
              </ScalePress>
              <ScalePress
                style={[s.emptyBtnOut, { borderColor: C.primary }]}
                onPress={() => router.push("/budget/categories")}
                scaleTo={0.95}
              >
                <Ionicons name="apps-outline" size={16} color={C.primary} />
                <Text style={[s.emptyBtnTxt, { color: C.primary }]}>
                  Add Category
                </Text>
              </ScalePress>
            </View>
          </FadeIn>
        )}
      </ScrollView>

      {/* ════ LOGOUT CONFIRM MODAL ════ */}
      <Modal
        visible={logoutModal}
        transparent
        animationType="fade"
        onRequestClose={() => setLogoutModal(false)}
      >
        <View style={[s.modalOverlay, { backgroundColor: C.overlay }]}>
          <View
            style={[
              s.modalCard,
              {
                backgroundColor: C.surfaceRaised,
                borderColor: C.border,
              },
              shadow.lg,
            ]}
          >
            <View
              style={[s.modalIconWrap, { backgroundColor: C.dangerMuted }]}
            >
              <Ionicons name="log-out-outline" size={26} color={C.danger} />
            </View>

            <Text style={[s.modalTitle, { color: C.text }]}>Sign out?</Text>
            <Text style={[s.modalSub, { color: C.textSub }]}>
              {user?.email
                ? `You're signed in as ${user.email}. You can sign back in anytime.`
                : "Are you sure you want to sign out of SplitSmart?"}
            </Text>

            <View style={s.modalActions}>
              <View style={{ flex: 1 }}>
                <ScalePress
                  style={[
                    s.modalBtn,
                    {
                      backgroundColor: C.bgElevated,
                      borderColor: C.border,
                      borderWidth: 1,
                    },
                  ]}
                  onPress={() => setLogoutModal(false)}
                  scaleTo={0.96}
                >
                  <Text style={[s.modalBtnTxt, { color: C.textSecondary }]}>
                    Cancel
                  </Text>
                </ScalePress>
              </View>
              <View style={{ flex: 1 }}>
                <ScalePress
                  style={[s.modalBtn, { backgroundColor: C.danger }]}
                  onPress={confirmLogout}
                  scaleTo={0.96}
                >
                  <Text style={[s.modalBtnTxt, { color: "#FFFFFF" }]}>
                    Sign Out
                  </Text>
                </ScalePress>
              </View>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const s = StyleSheet.create({
  px: { paddingHorizontal: Spacing.md },
  contentMax: { width: "100%", maxWidth: 640, alignSelf: "center" },

  // Hero — all text colors injected inline from theme tokens
  hero: {
    paddingTop: 56,
    paddingBottom: 46,
    paddingHorizontal: Spacing.md,
    borderBottomLeftRadius: Radius.xxl,
    borderBottomRightRadius: Radius.xxl,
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
  greetLine: { fontSize: 14, fontFamily: Fonts.semibold },
  greetSub: { fontSize: 12, fontFamily: Fonts.regular, marginTop: 2 },
  toggleBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  appPillBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    height: 36,
    paddingHorizontal: 12,
    borderRadius: 18,
  },
  appPillTxt: {
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  appName: {
    fontSize: 36,
    fontFamily: Fonts.extrabold,
    marginTop: 14,
    letterSpacing: -0.7,
  },
  heroDate: { fontSize: 12, fontFamily: Fonts.regular, marginTop: 4 },
  pillRow: { flexDirection: "row", gap: 10, marginTop: 20 },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: "#ffffff24",
    paddingHorizontal: 12,
    paddingVertical: 10,
    flex: 1,
    minWidth: 0,
    overflow: "hidden",
  },
  pillIconWrap: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#ffffff18",
    alignItems: "center",
    justifyContent: "center",
  },
  pillTextWrap: {
    flex: 1,
    minWidth: 0,
  },
  pillVal: { fontSize: 16, fontFamily: Fonts.bold, fontVariant: ["tabular-nums"] },
  pillLbl: { fontSize: 11, fontFamily: Fonts.medium, marginTop: 1 },

  // Today
  todayCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
  },
  todayHalf: { flex: 1, alignItems: "center" },
  todayDivider: { width: 1, height: 42 },
  todayLbl: { fontSize: 10, fontFamily: Fonts.bold, letterSpacing: 0.8 },
  todayVal: {
    fontSize: 21,
    fontFamily: Fonts.extrabold,
    marginTop: 4,
    fontVariant: ["tabular-nums"],
  },
  pctBadge: {
    borderRadius: Radius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  pctBadgeTxt: { fontSize: 11, fontFamily: Fonts.bold },

  // Stat cards — text always white on colored bg
  cardGrid: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  statCard: { borderRadius: Radius.xl, padding: Spacing.md },
  statTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  statIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#ffffff26",
    alignItems: "center",
    justifyContent: "center",
  },
  statSubPill: {
    backgroundColor: "#00000018",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: Radius.full,
  },
  statSub: { color: "#ffffffEE", fontSize: 10, fontFamily: Fonts.semibold },
  statVal: {
    color: "#ffffff",
    fontSize: 22,
    fontFamily: Fonts.extrabold,
    fontVariant: ["tabular-nums"],
  },
  statLbl: {
    color: "#ffffffCC",
    fontSize: 12,
    fontFamily: Fonts.semibold,
    marginTop: 3,
  },

  // Budget bar
  budgetCard: { borderRadius: Radius.xl, borderWidth: 1, padding: Spacing.md },
  budgetTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  budgetTitle: { fontSize: 15, fontFamily: Fonts.bold },
  budgetLink: { fontSize: 13, fontFamily: Fonts.bold },
  barTrack: { height: 10, borderRadius: 5, overflow: "hidden" },
  barFill: { height: "100%", borderRadius: 5 },
  budgetBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  budgetRemaining: { fontSize: 13, fontFamily: Fonts.medium },
  budgetPct: { fontSize: 13, fontFamily: Fonts.bold },

  // Actions
  sectionTitle: { fontSize: 16, fontFamily: Fonts.extrabold, marginBottom: Spacing.sm, letterSpacing: -0.2 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.sm,
  },
  seeAll: { fontSize: 13, fontFamily: Fonts.bold },
  actionRow: { flexDirection: "row", gap: Spacing.sm },
  actionTile: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 15,
    paddingHorizontal: 4,
    borderRadius: Radius.xl,
    borderWidth: 1,
    gap: 8,
    minHeight: 96,
  },
  actionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  actionLbl: { fontSize: 11, fontFamily: Fonts.bold, textAlign: "center" },

  // Activity
  activityCard: { borderRadius: Radius.xl, borderWidth: 1, overflow: "hidden" },
  recentRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
  },
  recentIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  recentInfo: { flex: 1 },
  recentTitle: { fontSize: 14, fontFamily: Fonts.bold },
  recentSub: { fontSize: 12, fontFamily: Fonts.regular, marginTop: 2 },
  recentAmt: {
    fontSize: 15,
    fontFamily: Fonts.bold,
    marginLeft: 8,
    fontVariant: ["tabular-nums"],
  },
  divider: { height: 1 },
  seeAllRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: 12,
    borderTopWidth: 1,
  },
  seeAllTxt: { fontSize: 13, fontFamily: Fonts.bold },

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
  emptyTitle: { fontSize: 22, fontFamily: Fonts.extrabold, textAlign: "center" },
  emptySub: { textAlign: "center", fontSize: 14, fontFamily: Fonts.regular, lineHeight: 21, marginTop: 8 },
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
  emptyBtnTxt: { color: "#fff", fontFamily: Fonts.bold, fontSize: 14 },

  // Logout confirm modal
  modalOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  modalCard: {
    width: "100%",
    maxWidth: 360,
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    alignItems: "center",
  },
  modalIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  modalTitle: {
    fontSize: 20,
    fontFamily: Fonts.extrabold,
    marginBottom: 6,
  },
  modalSub: {
    fontSize: 13,
    fontFamily: Fonts.regular,
    lineHeight: 19,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  modalActions: {
    flexDirection: "row",
    gap: Spacing.sm,
    width: "100%",
  },
  modalBtn: {
    paddingVertical: 13,
    borderRadius: Radius.full,
    alignItems: "center",
    justifyContent: "center",
  },
  modalBtnTxt: {
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
});
