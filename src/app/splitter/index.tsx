import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Modal,
  Alert,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useSplitter } from "../../context/SplitterContext";
import { useTheme } from "../../context/ThemeContext";
import { formatCurrency } from "../../utils/currency";
import { formatDate } from "../../utils/date";
import { computeBalances } from "../../utils/splitAlgorithm";
import { Fonts, Radius, Spacing, Typography } from "../../utils/theme";
import { FadeSlideIn, ScalePress } from "../../components/common/AnimatedPrimitives";
import type { Group } from "../../types/splitter";

const GROUP_BG = [
  "#6366F1",
  "#F43F5E",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#0EA5E9",
];

function GroupCard({
  group,
  totalExpenses,
  expenseCount,
  onPress,
  onDelete,
}: {
  group: Group;
  totalExpenses: number;
  expenseCount: number;
  onPress: () => void;
  onDelete: () => void;
}) {
  const { colors, shadow } = useTheme();
  const bg = GROUP_BG[group.name.charCodeAt(0) % GROUP_BG.length];
  return (
    <TouchableOpacity
      style={[
        styles.groupCard,
        { backgroundColor: colors.surface, borderColor: colors.border },
        shadow.sm,
      ]}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={[styles.groupAvatar, { backgroundColor: bg }]}>
        <Text style={styles.groupAvatarText}>
          {group.name.charAt(0).toUpperCase()}
        </Text>
      </View>
      <View style={styles.groupInfo}>
        <Text style={[styles.groupName, { color: colors.text }]}>
          {group.name}
        </Text>
        <Text style={[styles.groupMeta, { color: colors.textMuted }]}>
          {group.members.length} member{group.members.length !== 1 ? "s" : ""} ·{" "}
          {formatDate(group.createdAt)}
        </Text>
        <View
          style={[styles.expBadge, { backgroundColor: colors.primary + "18" }]}
        >
          <Ionicons name="receipt-outline" size={10} color={colors.primary} />
          <Text style={[styles.expBadgeText, { color: colors.primary }]}>
            {expenseCount} expense{expenseCount !== 1 ? "s" : ""}
          </Text>
        </View>
      </View>
      <View style={styles.groupRight}>
        <Text style={[styles.groupAmount, { color: colors.primary }]}>
          {formatCurrency(totalExpenses)}
        </Text>
        <Text style={[styles.groupAmountLabel, { color: colors.textMuted }]}>
          total
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={onDelete}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Ionicons name="trash-outline" size={16} color={colors.danger} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function SplitterScreen() {
  const router = useRouter();
  const { colors, isDark, shadow } = useTheme();
  const { groups, expenses, dispatch } = useSplitter();
  const [modal, setModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [membersText, setMembersText] = useState("");

  function createGroup() {
    const name = groupName.trim();
    if (!name) return;
    const memberNames = membersText
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean);
    if (memberNames.length < 1) {
      Alert.alert("Add at least one member");
      return;
    }
    const members = memberNames.map((n, i) => ({
      id: `${Date.now()}_${i}`,
      name: n,
    }));
    const group: Group = {
      id: Date.now().toString(),
      name,
      members,
      createdAt: new Date().toISOString().split("T")[0],
    };
    dispatch({ type: "ADD_GROUP", payload: group });
    setGroupName("");
    setMembersText("");
    setModal(false);
  }

  const totalOutstanding = groups.reduce((groupSum, group) => {
    const ge = expenses.filter((e) => e.groupId === group.id);
    const balances = computeBalances(group.members, ge);
    return (
      groupSum +
      balances.filter((b) => b.net > 0).reduce((s, b) => s + b.net, 0)
    );
  }, 0);

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <StatusBar barStyle="light-content" />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <View style={styles.headerDecor} />
        <Text style={styles.headerTitle}>Expense Splitter</Text>
        <View style={styles.headerMeta}>
          <View style={styles.headerPill}>
            <Text style={styles.headerPillText}>
              {groups.length} group{groups.length !== 1 ? "s" : ""}
            </Text>
          </View>
          {totalOutstanding > 0 && (
            <View style={[styles.headerPill, { backgroundColor: "#FF6B6B33" }]}>
              <Ionicons name="cash-outline" size={12} color="#FFB3B3" />
              <Text style={[styles.headerPillText, { color: "#FFB3B3" }]}>
                {formatCurrency(totalOutstanding)} outstanding
              </Text>
            </View>
          )}
        </View>
      </View>

      <ScrollView
        style={{
          flex: 1,
          paddingHorizontal: Spacing.md,
          paddingTop: Spacing.md,
        }}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {groups.length === 0 ? (
          <View style={styles.empty}>
            <View
              style={[
                styles.emptyIcon,
                { backgroundColor: colors.primaryMuted },
              ]}
            >
              <Ionicons name="people" size={36} color={colors.primary} />
            </View>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No groups yet
            </Text>
            <Text style={[styles.emptySub, { color: colors.textSub }]}>
              Create a group and start splitting expenses with friends.
            </Text>
          </View>
        ) : (
          <View style={{ gap: Spacing.sm }}>
            {groups.map((g, idx) => {
              const groupExpenses = expenses.filter((e) => e.groupId === g.id);
              const total = groupExpenses.reduce((s, e) => s + e.amount, 0);
              return (
                <FadeSlideIn key={g.id} delay={idx * 60}>
                  <GroupCard
                    group={g}
                    totalExpenses={total}
                    expenseCount={groupExpenses.length}
                    onPress={() => router.push(`/splitter/${g.id}`)}
                    onDelete={() =>
                      Alert.alert(
                        "Delete group?",
                        `"${g.name}" and all its expenses will be removed.`,
                        [
                          { text: "Cancel", style: "cancel" },
                          {
                            text: "Delete",
                            style: "destructive",
                            onPress: () =>
                              dispatch({ type: "DELETE_GROUP", payload: g.id }),
                          },
                        ],
                      )
                    }
                  />
                </FadeSlideIn>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* FAB */}
      <View style={styles.fabWrap}>
        <ScalePress
          style={[styles.fab, { backgroundColor: colors.primary }, shadow.lg]}
          onPress={() => setModal(true)}
          scaleTo={0.9}
        >
          <Ionicons name="add" size={28} color="#fff" />
        </ScalePress>
      </View>

      {/* Modal */}
      <Modal
        visible={modal}
        animationType="slide"
        transparent
        onRequestClose={() => setModal(false)}
      >
        <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
          <View
            style={[styles.sheet, { backgroundColor: colors.surfaceRaised }]}
          >
            <View style={[styles.handle, { backgroundColor: colors.border }]} />
            <Text style={[styles.sheetTitle, { color: colors.text }]}>
              New Group
            </Text>

            <Text style={[styles.inputLabel, { color: colors.textSub }]}>
              Group Name
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.bg,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="e.g. Goa Trip"
              placeholderTextColor={colors.textMuted}
              value={groupName}
              onChangeText={setGroupName}
            />

            <Text style={[styles.inputLabel, { color: colors.textSub }]}>
              Members{" "}
              <Text style={{ fontFamily: Fonts.regular, color: colors.textMuted }}>
                (comma-separated)
              </Text>
            </Text>
            <TextInput
              style={[
                styles.input,
                {
                  backgroundColor: colors.bg,
                  borderColor: colors.border,
                  color: colors.text,
                },
              ]}
              placeholder="Alice, Bob, Charlie"
              placeholderTextColor={colors.textMuted}
              value={membersText}
              onChangeText={setMembersText}
            />

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={[
                  styles.cancelBtn,
                  { backgroundColor: colors.bg, borderColor: colors.border },
                ]}
                onPress={() => setModal(false)}
              >
                <Text style={[styles.cancelText, { color: colors.textSub }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.createBtn, { backgroundColor: colors.primary }]}
                onPress={createGroup}
              >
                <Text style={styles.createText}>Create</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 56,
    paddingBottom: 24,
    paddingHorizontal: Spacing.md,
    borderBottomLeftRadius: Radius.xl,
    borderBottomRightRadius: Radius.xl,
    overflow: "hidden",
  },
  headerDecor: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#ffffff0F",
    top: -50,
    right: -40,
  },
  headerTitle: { color: "#fff", ...Typography.xl, fontFamily: Fonts.extrabold },
  headerMeta: { flexDirection: "row", gap: 8, marginTop: 10 },
  headerPill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#ffffff22",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  headerPillText: { color: "#ffffffCC", fontSize: 12, fontFamily: Fonts.semibold },

  groupCard: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    padding: Spacing.md,
  },
  groupAvatar: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  groupAvatarText: { color: "#fff", fontSize: 20, fontFamily: Fonts.extrabold },
  groupInfo: { flex: 1 },
  groupName: { ...Typography.base, fontFamily: Fonts.bold },
  groupMeta: { fontSize: 12, fontFamily: Fonts.regular, marginTop: 2 },
  expBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    alignSelf: "flex-start",
    borderRadius: Radius.full,
    paddingHorizontal: 7,
    paddingVertical: 3,
    marginTop: 5,
  },
  expBadgeText: { fontSize: 10, fontFamily: Fonts.semibold },
  groupRight: { alignItems: "flex-end", marginRight: 12 },
  groupAmount: { ...Typography.base, fontFamily: Fonts.extrabold, fontVariant: ["tabular-nums"] },
  groupAmountLabel: { fontSize: 11, fontFamily: Fonts.regular },
  deleteBtn: { padding: 4 },

  empty: { alignItems: "center", paddingTop: 80 },
  emptyIcon: {
    width: 72,
    height: 72,
    borderRadius: Radius.lg,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
  },
  emptyTitle: { ...Typography.md, fontFamily: Fonts.bold },
  emptySub: {
    fontFamily: Fonts.regular,
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
    paddingHorizontal: 24,
  },

  fabWrap: {
    position: "absolute",
    right: Spacing.md,
    bottom: 24,
  },
  fab: {
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
  },

  overlay: { flex: 1, justifyContent: "flex-end" },
  sheet: {
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    padding: Spacing.lg,
    paddingBottom: 36,
  },
  handle: {
    width: 40,
    height: 4,
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: Spacing.md,
  },
  sheetTitle: { ...Typography.lg, fontFamily: Fonts.extrabold, marginBottom: Spacing.md },
  inputLabel: { fontSize: 13, fontFamily: Fonts.semibold, marginBottom: 6 },
  input: {
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    ...Typography.base,
    marginBottom: Spacing.md,
    borderWidth: 1,
  },
  modalActions: { flexDirection: "row", gap: Spacing.sm, marginTop: 4 },
  cancelBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radius.full,
    alignItems: "center",
    borderWidth: 1,
  },
  cancelText: { fontFamily: Fonts.bold },
  createBtn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: Radius.full,
    alignItems: "center",
  },
  createText: { color: "#fff", fontFamily: Fonts.bold },
});
