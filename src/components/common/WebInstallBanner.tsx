import { useEffect, useState } from "react";
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Linking,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../context/ThemeContext";
import { Fonts, Radius, Spacing } from "../../utils/theme";
import { ScalePress } from "./AnimatedPrimitives";

// Replace this fallback with your EAS / Google Drive / GitHub Release APK URL,
// or set EXPO_PUBLIC_APP_DOWNLOAD_URL in Netlify environment variables.
export const APP_DOWNLOAD_URL =
  process.env.EXPO_PUBLIC_APP_DOWNLOAD_URL ||
  "https://expo.dev/artifacts/eas/YOUR_BUILD_ID.apk";

const DISMISS_KEY = "@splitsmart_web_install_dismissed";

export async function openAppDownload() {
  try {
    await Linking.openURL(APP_DOWNLOAD_URL);
  } catch {
    // Ignore if popup blocked
  }
}

export function WebAppDownloadCard() {
  const { colors, shadow } = useTheme();

  if (Platform.OS !== "web") return null;

  return (
    <View
      style={[
        cardStyles.wrap,
        {
          backgroundColor: colors.surface,
          borderColor: colors.border,
        },
        shadow.sm,
      ]}
    >
      <View
        style={[
          cardStyles.iconWrap,
          { backgroundColor: colors.primaryMuted },
        ]}
      >
        <Ionicons
          name="phone-portrait-outline"
          size={22}
          color={colors.primary}
        />
      </View>

      <View style={cardStyles.info}>
        <Text style={[cardStyles.title, { color: colors.text }]}>
          Install SplitSmart App
        </Text>
        <Text style={[cardStyles.sub, { color: colors.textSub }]}>
          Better performance & offline access on Android
        </Text>
      </View>

      <ScalePress
        style={[cardStyles.btn, { backgroundColor: colors.primary }]}
        onPress={openAppDownload}
        scaleTo={0.95}
      >
        <Ionicons name="download-outline" size={16} color="#fff" />
        <Text style={cardStyles.btnText}>Get APK</Text>
      </ScalePress>
    </View>
  );
}

export function WebInstallBanner() {
  const { colors, shadow } = useTheme();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (Platform.OS !== "web") return;
    let cancelled = false;

    AsyncStorage.getItem(DISMISS_KEY)
      .then((val) => {
        if (!cancelled && val !== "1") {
          setVisible(true);
        }
      })
      .catch(() => {
        if (!cancelled) setVisible(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (Platform.OS !== "web" || !visible) return null;

  const dismiss = async () => {
    setVisible(false);
    try {
      await AsyncStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={dismiss}
    >
      <View style={[styles.overlay, { backgroundColor: colors.overlay }]}>
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.surfaceRaised,
              borderColor: colors.border,
            },
            shadow.lg,
          ]}
        >
          <TouchableOpacity
            onPress={dismiss}
            style={[styles.closeBtn, { backgroundColor: colors.bg }]}
            accessibilityLabel="Close install prompt"
          >
            <Ionicons name="close" size={18} color={colors.textSub} />
          </TouchableOpacity>

          <View
            style={[
              styles.iconWrap,
              { backgroundColor: colors.primaryMuted },
            ]}
          >
            <Ionicons
              name="phone-portrait-outline"
              size={30}
              color={colors.primary}
            />
          </View>

          <View
            style={[
              styles.badge,
              { backgroundColor: colors.secondaryMuted },
            ]}
          >
            <Ionicons
              name="sparkles-outline"
              size={12}
              color={colors.secondary}
            />
            <Text style={[styles.badgeText, { color: colors.secondary }]}>
              ANDROID APP AVAILABLE
            </Text>
          </View>

          <Text style={[styles.title, { color: colors.text }]}>
            Get the SplitSmart App
          </Text>
          <Text style={[styles.sub, { color: colors.textSub }]}>
            For a smoother experience, faster performance, and full offline
            access, install the mobile app on your phone.
          </Text>

          <ScalePress
            style={[
              styles.downloadBtn,
              { backgroundColor: colors.primary },
              shadow.sm,
            ]}
            onPress={openAppDownload}
            scaleTo={0.97}
          >
            <Ionicons name="download-outline" size={18} color="#fff" />
            <Text style={styles.downloadTxt}>Download App (APK)</Text>
          </ScalePress>

          <TouchableOpacity
            style={[
              styles.webBtn,
              { borderColor: colors.border, backgroundColor: colors.bg },
            ]}
            onPress={dismiss}
          >
            <Text style={[styles.webTxt, { color: colors.textSub }]}>
              Continue on Web
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.lg,
  },
  card: {
    width: "100%",
    maxWidth: 400,
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.lg,
    alignItems: "center",
  },
  closeBtn: {
    position: "absolute",
    top: 14,
    right: 14,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrap: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    marginBottom: Spacing.sm,
  },
  badgeText: {
    fontSize: 10,
    fontFamily: Fonts.bold,
    letterSpacing: 0.7,
  },
  title: {
    fontSize: 22,
    fontFamily: Fonts.extrabold,
    textAlign: "center",
    marginBottom: 8,
  },
  sub: {
    fontSize: 13,
    fontFamily: Fonts.regular,
    lineHeight: 20,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  downloadBtn: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: Radius.full,
    marginBottom: Spacing.sm,
  },
  downloadTxt: {
    color: "#fff",
    fontSize: 15,
    fontFamily: Fonts.bold,
  },
  webBtn: {
    width: "100%",
    paddingVertical: 12,
    borderRadius: Radius.full,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  webTxt: {
    fontSize: 14,
    fontFamily: Fonts.semibold,
  },
});

const cardStyles = StyleSheet.create({
  wrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: Radius.xl,
    borderWidth: 1,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.lg,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontFamily: Fonts.bold,
  },
  sub: {
    fontSize: 12,
    fontFamily: Fonts.regular,
    marginTop: 2,
  },
  btn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: Radius.full,
  },
  btnText: {
    color: "#fff",
    fontSize: 12,
    fontFamily: Fonts.bold,
  },
});
