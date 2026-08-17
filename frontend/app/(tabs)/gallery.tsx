import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Dimensions, Modal } from 'react-native';
import { Image } from 'expo-image';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import StickyHeader from '@/src/components/StickyHeader';
import FloatingActions from '@/src/components/FloatingActions';
import { colors, radius, spacing } from '@/src/theme';
import { GALLERY, GALLERY_CATEGORIES, GalleryItem } from '@/src/data';

const { width: WIN_W } = Dimensions.get('window');
const COL_W = (WIN_W - spacing.lg * 2 - spacing.md) / 2;

export default function GalleryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [active, setActive] = React.useState<(typeof GALLERY_CATEGORIES)[number]>('All');
  const [preview, setPreview] = React.useState<GalleryItem | null>(null);

  const filtered = active === 'All' ? GALLERY : GALLERY.filter((g) => g.category === active);

  const onChipPress = (c: (typeof GALLERY_CATEGORIES)[number]) => {
    Haptics.selectionAsync().catch(() => {});
    setActive(c);
  };

  return (
    <View style={styles.root} testID="gallery-screen">
      <StickyHeader title="Project Gallery" onQuotePress={() => router.push('/(tabs)/contact')} />

      {/* Sticky category chip row */}
      <View style={styles.chipRowWrap} testID="gallery-filters">
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipContent}
        >
          {GALLERY_CATEGORIES.map((c) => {
            const selected = c === active;
            return (
              <Pressable
                key={c}
                testID={`gallery-chip-${c.toLowerCase().replace(/\s+/g, '-')}`}
                onPress={() => onChipPress(c)}
                style={[styles.chip, selected && styles.chipActive]}
              >
                <Text style={[styles.chipText, selected && styles.chipTextActive]}>{c}</Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: insets.bottom + 140 }}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="image" size={28} color={colors.muted} />
            <Text style={styles.emptyText}>No photos in this category yet.</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {filtered.map((g, idx) => (
              <Pressable
                key={g.id}
                testID={`gallery-item-${g.id}`}
                onPress={() => setPreview(g)}
                style={[styles.tile, { height: idx % 3 === 0 ? 220 : 160 }]}
              >
                <Image source={{ uri: g.image }} style={StyleSheet.absoluteFillObject} contentFit="cover" transition={200} />
                <View style={styles.tileTagWrap}>
                  <Text style={styles.tileTag}>{g.category}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      <Modal visible={!!preview} transparent animationType="fade" onRequestClose={() => setPreview(null)}>
        <View style={styles.modalBg} testID="gallery-preview-modal">
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setPreview(null)} />
          <View style={styles.modalCard}>
            {preview && (
              <>
                <Image source={{ uri: preview.image }} style={styles.modalImg} contentFit="cover" />
                <View style={styles.modalMeta}>
                  <Text style={styles.modalTitle}>{preview.title}</Text>
                  <Text style={styles.modalCat}>{preview.category}</Text>
                </View>
              </>
            )}
            <Pressable testID="gallery-preview-close" style={styles.modalClose} onPress={() => setPreview(null)}>
              <Feather name="x" size={20} color={colors.onSurfaceInverse} />
            </Pressable>
          </View>
        </View>
      </Modal>

      <FloatingActions />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  chipRowWrap: {
    height: 56,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  chipContent: { paddingHorizontal: spacing.lg, gap: spacing.sm, alignItems: 'center' },
  chip: {
    height: 36,
    flexShrink: 0,
    paddingHorizontal: spacing.md,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: { backgroundColor: colors.brandPrimary, borderColor: colors.brandPrimary },
  chipText: { color: colors.onSurface, fontSize: 12, fontWeight: '600' },
  chipTextActive: { color: colors.onBrandPrimary, fontWeight: '700' },

  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tile: {
    width: COL_W,
    borderRadius: radius.md,
    overflow: 'hidden',
    backgroundColor: colors.surfaceTertiary,
  },
  tileTagWrap: {
    position: 'absolute',
    left: spacing.sm,
    bottom: spacing.sm,
    backgroundColor: 'rgba(18,18,18,0.72)',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
  tileTag: { color: colors.onSurfaceInverse, fontSize: 10, fontWeight: '700' },

  empty: { alignItems: 'center', paddingVertical: spacing.xxxl, gap: spacing.sm },
  emptyText: { color: colors.muted, fontSize: 13 },

  // modal
  modalBg: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.9)',
    alignItems: 'center', justifyContent: 'center',
    padding: spacing.lg,
  },
  modalCard: { width: '100%', maxWidth: 500, borderRadius: radius.md, overflow: 'hidden', backgroundColor: '#000' },
  modalImg: { width: '100%', height: 380 },
  modalMeta: { padding: spacing.md, backgroundColor: '#111' },
  modalTitle: { color: colors.onSurfaceInverse, fontWeight: '700', fontSize: 15 },
  modalCat: { color: colors.brandPrimary, fontSize: 11, letterSpacing: 1, marginTop: 2, textTransform: 'uppercase' },
  modalClose: {
    position: 'absolute',
    top: spacing.sm, right: spacing.sm,
    width: 34, height: 34, borderRadius: 999,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center', justifyContent: 'center',
  },
});
