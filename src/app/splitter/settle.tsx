import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSplitter } from "../../context/SplitterContext";
import { useTheme } from "../../context/ThemeContext";
import { computeBalances, simplifyDebts } from "../../utils/splitAlgorithm";
import { formatCurrency } from "../../utils/currency";
import { Fonts, Radius, Spacing } from "../../utils/theme";
import { FadeSlideIn } from "../../components/common/AnimatedPrimitives";

export default function SettleScreen() {
  const router = useRouter();
  const { colors, shadow } = useTheme();
  const { groups, expenses } = useSplitter();

  // Aggregate settlements across ALL groups
  const allSettlements = groups.flatMap((g) => {
    const ge = expenses.filter((e) => e.groupId === g.id);
    const balances = computeBalances(g.members, ge);
    return simplifyDebts(balances).map((s) => ({ ...s, groupName: g.name }));
  });

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.decor} />
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settle Up</Text>
        <Text style={styles.headerSub}>
          All pending settlements across groups
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {allSettlements.length === 0 ? (
          <View style={styles.empty}>
            <View
              style={[
                styles.emptyIcon,
                { backgroundColor: colors.successMuted },
              ]}
            >
              <Ionicons
                name="checkmark-circle"
                size={40}
                color={colors.success}
              />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              All settled up!
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSub }]}>
              No pending payments across any of your groups.
            </Text>
          </View>
        ) : (
          <>
            <Text style={[styles.hint, { color: colors.textMuted }]}>
              {allSettlements.length} payment
              {allSettlements.length !== 1 ? "s" : ""} needed
            </Text>
            {allSettlements.map((s, i) => (
              <FadeSlideIn
                key={i}
                delay={i * 65}
                style={[
                  styles.card,
                  { backgroundColor: colors.surface, borderColor: colors.border },
                  shadow.sm,
                ]}
              >
                {/* Group badge */}
                <View
                  style={[
                    styles.groupBadge,
                    { backgroundColor: colors.primaryMuted },
                  ]}
                >
                  <Ionicons
                    name="people-outline"
                    size={12}
                    color={colors.primary}
                  />
                  <Text
                    style={[styles.groupBadgeText, { color: colors.primary }]}
                  >
                    {s.groupName}
                  </Text>
                </View>

                <View style={styles.row}>
                  {/* From */}
                  <View style={styles.person}>
                    <View
                      style={[
                        styles.avatar,
                        { backgroundColor: colors.danger },
                      ]}
                    >
                      <Text style={styles.avatarText}>
                        {s.fromName.charAt(0)}
                      </Text>
                    </View>
                    <Text style={[styles.name, { color: colors.text }]}>
                      {s.fromName}
                    </Text>
                  </View>

                  {/* Arrow + amount */}
                  <View style={styles.middle}>
                    <Text style={[styles.amount, { color: colors.primary }]}>
                      {formatCurrency(s.amount)}
                    </Text>
                    <Ionicons
                      name="arrow-forward"
                      size={18}
                      color={colors.textMuted}
                    />
                  </View>

                  {/* To */}
                  <View style={[styles.person, styles.personRight]}>
                    <View
                      style={[
                        styles.avatar,
                        { backgroundColor: colors.success },
                      ]}
                    >
                      <Text style={styles.avatarText}>
                        {s.toName.charAt(0)}
                      </Text>
                    </View>
                    <Text style={[styles.name, { color: colors.text }]}>
                      {s.toName}
                    </Text>
                  </View>
                </View>

                <Text style={[styles.caption, { color: colors.textMuted }]}>
                  {s.fromName} pays {s.toName} {formatCurrency(s.amount)}
                </Text>
              </FadeSlideIn>
            ))}
          </>
        )}
        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 50,
    paddingBottom: 24,
    paddingHorizontal: Spacing.md,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    overflow: "hidden",
  },
  decor: {
    position: "absolute",
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: "#ffffff12",
    top: -40,
    right: -20,
  },
  backBtn: { marginBottom: 8 },
  headerTitle: { color: "#fff", fontSize: 24, fontFamily: Fonts.extrabold },
  headerSub: { color: "#ffffffaa", fontSize: 13, fontFamily: Fonts.regular, marginTop: 4 },
  scroll: { padding: Spacing.md },
  hint: { fontSize: 13, fontFamily: Fonts.regular, marginBottom: Spacing.sm },
  card: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
  },
  groupBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    alignSelf: "flex-start",
    borderRadius: Radius.full,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 12,
  },
  groupBadgeText: { fontSize: 11, fontFamily: Fonts.bold },
  row: { flexDirection: "row", alignItems: "center", marginBottom: 8 },
  person: { flex: 1, alignItems: "center", gap: 6 },
  personRight: { alignItems: "center" },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: { color: "#fff", fontFamily: Fonts.extrabold, fontSize: 18 },
  name: { fontSize: 13, fontFamily: Fonts.semibold },
  middle: { alignItems: "center", gap: 4, paddingHorizontal: 8 },
  amount: { fontSize: 16, fontFamily: Fonts.extrabold, fontVariant: ["tabular-nums"] },
  caption: { fontSize: 12, fontFamily: Fonts.regular, textAlign: "center" },
  empty: { alignItems: "center", paddingTop: 80, gap: 12 },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { fontSize: 20, fontFamily: Fonts.extrabold },
  emptySub: {
    textAlign: "center",
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    paddingHorizontal: 24,
  },
});
