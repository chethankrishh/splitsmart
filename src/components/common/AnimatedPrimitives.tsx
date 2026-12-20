import React, { useEffect, useRef } from "react";
import {
  Animated,
  Easing,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

/**
 * Fades in and slides up smoothly on mount.
 */
export function FadeSlideIn({
  children,
  delay = 0,
  duration = 420,
  offset = 18,
  style,
}: {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  offset?: number;
  style?: StyleProp<ViewStyle>;
}) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(offset)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration,
        delay,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [delay, duration, opacity, translateY]);

  return (
    <Animated.View style={[{ opacity, transform: [{ translateY }] }, style]}>
      {children}
    </Animated.View>
  );
}

/**
 * Tactile spring-scale press wrapper for cards, buttons, and FABs.
 */
export function ScalePress({
  children,
  onPress,
  style,
  scaleTo = 0.95,
  disabled = false,
  accessibilityLabel,
}: {
  children: React.ReactNode;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
  disabled?: boolean;
  accessibilityLabel?: string;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: scaleTo,
      useNativeDriver: true,
      speed: 32,
      bounciness: 4,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      friction: 4,
      tension: 120,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={style}
        onPress={onPress}
        onPressIn={pressIn}
        onPressOut={pressOut}
        activeOpacity={0.92}
        disabled={disabled}
        accessibilityLabel={accessibilityLabel}
      >
        {children}
      </TouchableOpacity>
    </Animated.View>
  );
}

/**
 * Subtle floating & breathing ambient orb for hero headers.
 */
export function PulseOrb({
  style,
  duration = 3800,
  drift = 8,
}: {
  style?: StyleProp<ViewStyle>;
  duration?: number;
  drift?: number;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, {
          toValue: 1,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(anim, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [anim, duration]);

  const scale = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.12],
  });
  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -drift],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[style, { transform: [{ scale }, { translateY }] }]}
    />
  );
}

/**
 * Smoothly animated horizontal progress bar.
 */
export function AnimatedProgressBar({
  pct,
  color,
  trackColor,
  height = 8,
  delay = 180,
}: {
  pct: number;
  color: string;
  trackColor: string;
  height?: number;
  delay?: number;
}) {
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: Math.min(Math.max(pct, 0), 100),
      duration: 750,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();
  }, [anim, delay, pct]);

  const width = anim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
    extrapolate: "clamp",
  });

  return (
    <View
      style={{
        height,
        borderRadius: height / 2,
        backgroundColor: trackColor,
        overflow: "hidden",
      }}
    >
      <Animated.View
        style={{
          height: "100%",
          borderRadius: height / 2,
          width,
          backgroundColor: color,
        }}
      />
    </View>
  );
}
