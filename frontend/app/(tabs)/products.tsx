import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import StickyHeader from '@/src/components/StickyHeader';
import FloatingActions from '@/src/components/FloatingActions';
import { colors, radius, spacing, shadow, fonts } from '@/src/theme';
import { PRODUCTS } from '@/src/data';

const { width: WIN_W } = Dimensions.get('window');
const CARD_W = WIN_W - spacing.lg * 2;

export default function ProductsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const gotoContact = () => router.push('/(tabs)/contact');

  return (
    <View style={styles.root} testID="products-screen">
      <StickyHeader title="Our Products" onQuotePress={gotoContact} />
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: insets.bottom + 140 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.intro}>
          Explore our showcase of aluminium, UPVC and glass systems — built for durability and modern living.
        </Text>
        <View style={{ gap: spacing.lg }}>
          {PRODUCTS.map((p, idx) => (
            <View key={p.id} style={styles.card} testID={`product-card-${p.id}`}>
              <Image source={{ uri: p.image }} style={styles.img} contentFit="cover" transition={250} />
              <LinearGradient
                colors={["transparent", "rgba(18,18,18,0.15)", "rgba(18,18,18,0.85)"]}
                style={StyleSheet.absoluteFill}
              />
              <View style={styles.tag}>
                <Text style={styles.tagText}>{p.category}</Text>
              </View>
              <View style={styles.content}>
                <Text style={styles.title}>{p.title}</Text>
                <Text style={styles.tagline}>{p.tagline}</Text>
                <View style={styles.row}>
                  <Pressable
                    testID={`product-quote-${p.id}`}
                    onPress={gotoContact}
                    style={styles.primaryBtn}
                  >
                    <Text style={styles.primaryBtnText}>Get Quote</Text>
                    <Feather name="arrow-right" size={14} color={colors.onBrandPrimary} />
                  </Pressable>
                  <Pressable
                    testID={`product-details-${p.id}`}
                    onPress={gotoContact}
                    style={styles.ghostBtn}
                  >
                    <Text style={styles.ghostBtnText}>View Details</Text>
                  </Pressable>
                </View>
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
  card: {
    width: CARD_W,
    height: 340,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: '#000',
    ...shadow.soft,
  },
  img: { ...StyleSheet.absoluteFillObject, backgroundColor: colors.surfaceTertiary },
  tag: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: radius.pill,
  },
  tagText: { color: colors.onSurface, fontSize: 11, fontWeight: '700', letterSpacing: 0.4 },
  content: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    padding: spacing.lg,
    gap: 4,
  },
  title: { color: colors.onSurfaceInverse, fontFamily: fonts.display, fontSize: 22, fontWeight: '700' },
  tagline: { color: 'rgba(255,255,255,0.85)', fontSize: 12, marginBottom: spacing.md },
  row: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.brandPrimary,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.pill,
  },
  primaryBtnText: { color: colors.onBrandPrimary, fontWeight: '700', fontSize: 12 },
  ghostBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  ghostBtnText: { color: colors.onSurfaceInverse, fontWeight: '700', fontSize: 12 },
});
