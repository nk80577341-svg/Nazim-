import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, StyleProp } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { colors, radius, spacing } from '../theme';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: keyof typeof Feather.glyphMap;
  testID?: string;
  style?: StyleProp<ViewStyle>;
  full?: boolean;
};

export default function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
  icon,
  testID,
  style,
  full,
}: Props) {
  const isPrimary = variant === 'primary';
  const isOutline = variant === 'outline';
  const isSecondary = variant === 'secondary';

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        isPrimary && styles.primary,
        isSecondary && styles.secondary,
        isOutline && styles.outline,
        full && { alignSelf: 'stretch' },
        pressed && { opacity: 0.85, transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      {icon ? (
        <Feather
          name={icon}
          size={16}
          color={
            isPrimary
              ? colors.onBrandPrimary
              : isSecondary
              ? colors.onBrandSecondary
              : colors.onSurface
          }
        />
      ) : null}
      <Text
        style={[
          styles.label,
          isPrimary && { color: colors.onBrandPrimary },
          isSecondary && { color: colors.onBrandSecondary },
          isOutline && { color: colors.onSurface },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingVertical: 12,
    borderRadius: radius.pill,
  },
  primary: { backgroundColor: colors.brandPrimary },
  secondary: { backgroundColor: colors.brandSecondary },
  outline: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
    backgroundColor: 'transparent',
  },
  label: { fontWeight: '700', fontSize: 14, letterSpacing: 0.3 },
});
