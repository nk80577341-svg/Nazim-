import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { colors, spacing, fonts, radius } from '../theme';

type Props = {
  onQuotePress?: () => void;
  transparent?: boolean;
  title?: string;
};

export default function StickyHeader({ onQuotePress, transparent, title }: Props) {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleQuote = () => {
    if (onQuotePress) return onQuotePress();
    router.push('/(tabs)/contact');
  };

  return (
    <View
      testID="sticky-header"
      style={[
        styles.wrap,
        { paddingTop: insets.top + spacing.sm },
        transparent ? styles.transparent : styles.solid,
      ]}
    >
      <View style={styles.row}>
        <View style={styles.logoWrap} testID="brand-logo">
          <View style={styles.logoMark}>
            <Text style={styles.logoMarkText}>A2Z</Text>
          </View>
          <View>
            <Text style={styles.brand} numberOfLines={1}>A2Z Windows</Text>
            <Text style={styles.brandSub} numberOfLines={1}>Doors · Interiors</Text>
          </View>
        </View>
        <Pressable
          testID="header-get-quote-button"
          onPress={handleQuote}
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
        >
          <Text style={styles.ctaText}>Get Free Quote</Text>
        </Pressable>
      </View>
      {title ? <Text style={styles.pageTitle}>{title}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  solid: { backgroundColor: colors.surface },
  transparent: { backgroundColor: 'rgba(255,255,255,0.92)' },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoWrap: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
  logoMark: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    backgroundColor: colors.brandSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoMarkText: {
    color: colors.brandPrimary,
    fontWeight: '800',
    fontSize: 13,
    letterSpacing: 1,
  },
  brand: { fontFamily: fonts.display, fontSize: 18, color: colors.onSurface, fontWeight: '700' },
  brandSub: { fontSize: 11, color: colors.muted, letterSpacing: 1.4, textTransform: 'uppercase' },
  cta: {
    backgroundColor: colors.brandPrimary,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.pill,
  },
  pressed: { opacity: 0.85 },
  ctaText: { color: colors.onBrandPrimary, fontWeight: '700', fontSize: 12, letterSpacing: 0.4 },
  pageTitle: {
    fontFamily: fonts.display,
    fontSize: 26,
    color: colors.onSurface,
    marginTop: spacing.lg,
    fontWeight: '700',
  },
});
