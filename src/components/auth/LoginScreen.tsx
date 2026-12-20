import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  StatusBar,
} from "react-native";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Fonts, Radius, Spacing } from "../../utils/theme";
import {
  FadeSlideIn,
  PulseOrb,
  ScalePress,
} from "../common/AnimatedPrimitives";
import { openAppDownload } from "../common/WebInstallBanner";

type AuthMode = "signin" | "signup";

export default function LoginScreen() {
  const { login } = useAuth();
  const { colors, isDark, shadow, toggle } = useTheme();

  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setError(null);
    if (mode === "signup" && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password, mode === "signup" ? name : undefined);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not sign in. Try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function switchMode(next: AuthMode) {
    setMode(next);
    setError(null);
  }

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <StatusBar barStyle="light-content" />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* ── Top Hero ── */}
          <View style={[styles.hero, { backgroundColor: colors.primary }]}>
            <PulseOrb style={styles.blob1} duration={4200} drift={10} />
            <PulseOrb style={styles.blob2} duration={3400} drift={-8} />

            <FadeSlideIn delay={0} offset={12}>
              <View style={styles.heroTop}>
                <View style={styles.brandBadge}>
                  <Ionicons name="wallet" size={24} color="#fff" />
                </View>
                <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
                  {Platform.OS === "web" && (
                    <ScalePress
                      style={styles.appPillBtn}
                      onPress={openAppDownload}
                      scaleTo={0.92}
                      accessibilityLabel="Download Android App"
                    >
                      <Ionicons
                        name="download-outline"
                        size={15}
                        color={colors.heroText}
                      />
                      <Text
                        style={[styles.appPillTxt, { color: colors.heroText }]}
                      >
                        Get App
                      </Text>
                    </ScalePress>
                  )}
                  <ScalePress
                    style={styles.themeBtn}
                    onPress={toggle}
                    scaleTo={0.9}
                    accessibilityLabel="Toggle theme"
                  >
                    <Ionicons
                      name={isDark ? "sunny" : "moon"}
                      size={17}
                      color={colors.heroText}
                    />
                  </ScalePress>
                </View>
              </View>
            </FadeSlideIn>

            <FadeSlideIn delay={80} offset={14}>
              <Text style={[styles.appName, { color: colors.heroText }]}>
                SplitSmart
              </Text>
              <Text style={[styles.tagline, { color: colors.heroTextSub }]}>
                Split bills effortlessly & stay on top of your daily budget.
              </Text>
            </FadeSlideIn>
          </View>

          {/* ── Form Card ── */}
          <FadeSlideIn delay={150} offset={22} style={styles.body}>
            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                },
                shadow.md,
              ]}
            >
              {/* Mode Toggle */}
              <View
                style={[styles.modeRow, { backgroundColor: colors.bgElevated }]}
              >
                {(
                  [
                    { key: "signin", label: "Sign In" },
                    { key: "signup", label: "Create Account" },
                  ] as const
                ).map((item) => {
                  const active = mode === item.key;
                  return (
                    <TouchableOpacity
                      key={item.key}
                      style={[
                        styles.modeBtn,
                        active && { backgroundColor: colors.surface },
                        active && shadow.sm,
                      ]}
                      onPress={() => switchMode(item.key)}
                      activeOpacity={0.85}
                    >
                      <Text
                        style={[
                          styles.modeText,
                          { color: active ? colors.primary : colors.textSub },
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={[styles.formTitle, { color: colors.text }]}>
                {mode === "signin" ? "Welcome back" : "Get started"}
              </Text>
              <Text style={[styles.formSub, { color: colors.textSub }]}>
                {mode === "signin"
                  ? "Enter your email and password to continue."
                  : "Create a local account to start tracking."}
              </Text>

              {error && (
                <View
                  style={[
                    styles.errorBox,
                    {
                      backgroundColor: colors.dangerMuted,
                      borderColor: colors.danger + "55",
                    },
                  ]}
                >
                  <Ionicons
                    name="alert-circle-outline"
                    size={16}
                    color={colors.danger}
                  />
                  <Text style={[styles.errorText, { color: colors.danger }]}>
                    {error}
                  </Text>
                </View>
              )}

              {mode === "signup" && (
                <>
                  <Text style={[styles.label, { color: colors.textSecondary }]}>
                    Full Name
                  </Text>
                  <View
                    style={[
                      styles.inputWrap,
                      {
                        backgroundColor: colors.bg,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Ionicons
                      name="person-outline"
                      size={18}
                      color={colors.textMuted}
                    />
                    <TextInput
                      style={[styles.input, { color: colors.text }]}
                      placeholder="e.g. Aarav Sharma"
                      placeholderTextColor={colors.textMuted}
                      value={name}
                      onChangeText={(t) => {
                        setName(t);
                        if (error) setError(null);
                      }}
                      autoCapitalize="words"
                      returnKeyType="next"
                    />
                  </View>
                </>
              )}

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Email
              </Text>
              <View
                style={[
                  styles.inputWrap,
                  {
                    backgroundColor: colors.bg,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={18}
                  color={colors.textMuted}
                />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="you@example.com"
                  placeholderTextColor={colors.textMuted}
                  value={email}
                  onChangeText={(t) => {
                    setEmail(t);
                    if (error) setError(null);
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                />
              </View>

              <Text style={[styles.label, { color: colors.textSecondary }]}>
                Password
              </Text>
              <View
                style={[
                  styles.inputWrap,
                  {
                    backgroundColor: colors.bg,
                    borderColor: colors.border,
                  },
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={18}
                  color={colors.textMuted}
                />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="At least 4 characters"
                  placeholderTextColor={colors.textMuted}
                  value={password}
                  onChangeText={(t) => {
                    setPassword(t);
                    if (error) setError(null);
                  }}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  returnKeyType="done"
                  onSubmitEditing={handleSubmit}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={18}
                    color={colors.textMuted}
                  />
                </TouchableOpacity>
              </View>

              <ScalePress
                style={[
                  styles.submitBtn,
                  { backgroundColor: colors.primary },
                  submitting && { opacity: 0.7 },
                  shadow.sm,
                ]}
                onPress={handleSubmit}
                disabled={submitting}
                scaleTo={0.97}
              >
                {submitting ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <>
                    <Text style={styles.submitText}>
                      {mode === "signin" ? "Sign In" : "Create Account"}
                    </Text>
                    <Ionicons name="arrow-forward" size={18} color="#fff" />
                  </>
                )}
              </ScalePress>
            </View>

            <Text style={[styles.hint, { color: colors.textMuted }]}>
              Demo mode: sign in with any valid email and a 4+ character
              password. Your session is saved locally on this device.
            </Text>
          </FadeSlideIn>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  scroll: { flexGrow: 1, paddingBottom: Spacing.xl },

  hero: {
    paddingTop: 64,
    paddingBottom: 48,
    paddingHorizontal: Spacing.lg,
    overflow: "hidden",
  },
  blob1: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#ffffff10",
    top: -80,
    right: -60,
  },
  blob2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#00000014",
    bottom: -30,
    left: -20,
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  brandBadge: {
    width: 48,
    height: 48,
    borderRadius: Radius.lg,
    backgroundColor: "#ffffff24",
    alignItems: "center",
    justifyContent: "center",
  },
  themeBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#00000022",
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
    backgroundColor: "#00000028",
  },
  appPillTxt: {
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
  appName: {
    fontSize: 34,
    fontFamily: Fonts.extrabold,
    letterSpacing: -0.7,
  },
  tagline: {
    fontSize: 14,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    marginTop: 6,
    maxWidth: 300,
  },

  body: {
    paddingHorizontal: Spacing.md,
    marginTop: -24,
  },
  card: {
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
  },
  modeRow: {
    flexDirection: "row",
    borderRadius: Radius.lg,
    padding: 4,
    marginBottom: Spacing.lg,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: Radius.md,
    alignItems: "center",
  },
  modeText: {
    fontSize: 13,
    fontFamily: Fonts.bold,
  },
  formTitle: {
    fontSize: 22,
    fontFamily: Fonts.extrabold,
    letterSpacing: -0.3,
  },
  formSub: {
    fontSize: 13,
    fontFamily: Fonts.regular,
    marginTop: 4,
    marginBottom: Spacing.md,
  },

  errorBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: Radius.md,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontFamily: Fonts.semibold,
  },

  label: {
    fontSize: 13,
    fontFamily: Fonts.semibold,
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: Radius.md,
    borderWidth: 1,
    paddingHorizontal: 14,
    height: 48,
    marginBottom: Spacing.md,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: Fonts.regular,
    paddingVertical: 0,
  },

  submitBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderRadius: Radius.full,
    paddingVertical: 15,
    marginTop: Spacing.xs,
  },
  submitText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: Fonts.bold,
  },

  hint: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    textAlign: "center",
    lineHeight: 18,
    marginTop: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
});
