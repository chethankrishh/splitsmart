import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Fonts, Radius } from '../../utils/theme';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  style?: ViewStyle;
  textStyle?: TextStyle;
  disabled?: boolean;
}

export function Button({ label, onPress, variant = 'primary', style, textStyle, disabled }: Props) {
  const { colors, shadow } = useTheme();

  const variantStyle: ViewStyle =
    variant === 'primary'
      ? { backgroundColor: colors.primary, ...shadow.sm }
      : variant === 'secondary'
        ? {
            backgroundColor: colors.primaryMuted,
            borderWidth: 1,
            borderColor: colors.primary + '55',
          }
        : { backgroundColor: 'transparent' };

  const labelColor = variant === 'primary' ? '#FFFFFF' : colors.primary;

  return (
    <TouchableOpacity
      style={[styles.base, variantStyle, disabled && styles.disabled, style]}
      onPress={onPress}
      activeOpacity={0.82}
      disabled={disabled}
    >
      <Text style={[styles.label, { color: labelColor }, textStyle]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: 13,
    paddingHorizontal: 24,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: { opacity: 0.45 },
  label: { fontSize: 15, fontFamily: Fonts.bold, letterSpacing: 0.1 },
});
