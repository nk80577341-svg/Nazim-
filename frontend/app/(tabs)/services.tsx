import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import StickyHeader from '@/src/components/StickyHeader';
import FloatingActions from '@/src/components/FloatingActions';
import { colors, radius, spacing, shadow } from '@/src/theme';
import { SERVICES } from '@/src/data';

const { width: WIN_W } = Dimensions.get('window');
const CARD_W = (WIN_W - spacing.lg * 2 - spacing.md) / 2;

export default function ServicesScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const gotoContact = () => router.push('/(tabs)/contact');

  return (
    <View style={styles.root} testID="services-screen">
      <StickyHeader title="Our Services" onQuotePress={gotoContact} />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: insets.bottom + 140 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.intro}>
          A full range of professional window, door and interior services — measured, engineered and installed by our team.
        </Text>
        <View style={styles.grid}>
          {SERVICES.map((s) => (
            <View key={s.id} style={styles.card} testID={`service-card-${s.id}`}>
              <Image source={{ uri: s.image }} style={styles.img} contentFit="cover" transition={200} />
              <View style={styles.iconBadge}>
                <Feather name={s.icon as any} size={16} color={colors.brandPrimary} />
              </View>
              <View style={styles.body}>
                <Text style={styles.title} numberOfLines={1}>{s.title}</Text>
                <Text style={styles.desc} numberOfLines={2}>{s.description}</Text>
                <Pressable
                  testID={`service-quote-${s.id}`}
                  onPress={gotoContact}
                  style={({ pressed }) => [styles.quoteBtn, pressed && { opacity: 0.85 }]}
                >
                  <Text style={styles.quoteText}>Get Quote</Text>
                  <Feather name="arrow-right" size={14} color={colors.brandPrimary} />
                </Pressable>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <FloatingActions />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  intro: { color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: spacing.lg },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  card: {
    width: CARD_W,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow.soft,
  },
  img: { width: '100%', height: 120, backgroundColor: colors.surfaceTertiary },
  iconBadge: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    width: 32, height: 32, borderRadius: radius.sm,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center', justifyContent: 'center',
  },
  body: { padding: spacing.md, gap: 4 },
  title: { fontSize: 14, fontWeight: '700', color: colors.onSurface },
  desc: { fontSize: 12, color: colors.muted, lineHeight: 17, minHeight: 34 },
  quoteBtn: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  quoteText: { color: colors.brandPrimary, fontSize: 12, fontWeight: '700' },
});
