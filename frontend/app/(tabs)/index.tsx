import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Dimensions, Linking } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import StickyHeader from '@/src/components/StickyHeader';
import PrimaryButton from '@/src/components/PrimaryButton';
import FloatingActions, { openCall, openWhatsApp } from '@/src/components/FloatingActions';
import { colors, spacing, fonts, radius, shadow, CONTACT } from '@/src/theme';
import { SERVICES, TRUST_BADGES, WHY_CHOOSE_US } from '@/src/data';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1724582586529-62622e50c0b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwxfHxzbGlkaW5nJTIwZ2xhc3MlMjBkb29yJTIwbGl2aW5nJTIwcm9vbXxlbnwwfHx8fDE3ODY5OTYzNTl8MA&ixlib=rb-4.1.0&q=85';
const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1724582586458-a51791349977?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzl8MHwxfHNlYXJjaHwyfHxzbGlkaW5nJTIwZ2xhc3MlMjBkb29yJTIwbGl2aW5nJTIwcm9vbXxlbnwwfHx8fDE3ODY5OTYzNTl8MA&ixlib=rb-4.1.0&q=85';

const { width: WIN_W } = Dimensions.get('window');

type Testimonial = { id: string; name: string; location: string; rating: number; quote: string; role?: string };

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [testimonials, setTestimonials] = React.useState<Testimonial[]>([]);

  React.useEffect(() => {
    const url = `${process.env.EXPO_PUBLIC_BACKEND_URL}/api/testimonials`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => setTestimonials(data))
      .catch(() => {});
  }, []);

  const gotoContact = () => router.push('/(tabs)/contact');
  const gotoServices = () => router.push('/(tabs)/services');
  const gotoGallery = () => router.push('/(tabs)/gallery');
  const gotoProducts = () => router.push('/(tabs)/products');

  return (
    <View style={styles.root} testID="home-screen">
      <StickyHeader onQuotePress={gotoContact} />
      <ScrollView
        contentContainerStyle={{ paddingBottom: insets.bottom + 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO */}
        <View style={styles.hero} testID="hero-section">
          <Image source={{ uri: HERO_IMAGE }} style={styles.heroImg} contentFit="cover" transition={300} />
          <LinearGradient
            colors={["rgba(18,18,18,0.15)", "rgba(18,18,18,0.55)", "rgba(18,18,18,0.85)"]}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.heroContent}>
            <Text style={styles.heroKicker}>PREMIUM · SINCE ESTABLISHED</Text>
            <Text style={styles.heroTitle}>
              Transform Your Space with Premium Windows, Doors & Interiors
            </Text>
            <Text style={styles.heroSub}>
              Quality products, modern designs and professional installation for homes and businesses.
            </Text>
            <View style={styles.heroCtas}>
              <PrimaryButton
                testID="hero-get-quote-button"
                label="Get Free Quote"
                icon="arrow-right"
                onPress={gotoContact}
              />
              <View style={styles.heroSecondaryRow}>
                <Pressable testID="hero-call-button" style={styles.heroGhost} onPress={openCall}>
                  <Feather name="phone" size={14} color={colors.onSurfaceInverse} />
                  <Text style={styles.heroGhostText}>Call Now</Text>
                </Pressable>
                <Pressable testID="hero-whatsapp-button" style={styles.heroGhost} onPress={openWhatsApp}>
                  <Feather name="message-circle" size={14} color={colors.onSurfaceInverse} />
                  <Text style={styles.heroGhostText}>WhatsApp Us</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {/* TRUST BADGES */}
        <View style={styles.section} testID="trust-badges-section">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: spacing.md, paddingHorizontal: spacing.lg }}
          >
            {TRUST_BADGES.map((b) => (
              <View key={b.label} style={styles.trustChip} testID={`trust-${b.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <Feather name={b.icon as any} size={16} color={colors.brandPrimary} />
                <Text style={styles.trustText}>{b.label}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ABOUT */}
        <View style={[styles.section, styles.px]} testID="about-section">
          <Text style={styles.kicker}>ABOUT US</Text>
          <Text style={styles.h1}>Crafted with precision. Installed with pride.</Text>
          <Image source={{ uri: ABOUT_IMAGE }} style={styles.aboutImg} contentFit="cover" transition={300} />
          <Text style={styles.body}>
            A2Z Window and Door Interior Company is a trusted specialist in premium aluminium and UPVC systems,
            glass doors, partitions and modular interiors. From homes and apartments to offices and retail
            spaces, we bring modern design, dependable quality and clean installation to every project we
            undertake.
          </Text>
          <PrimaryButton label="Explore Our Services" icon="arrow-right" onPress={gotoServices} variant="outline" testID="about-explore-button" style={{ marginTop: spacing.lg, alignSelf: 'flex-start' }} />
        </View>

        {/* SERVICES PREVIEW */}
        <View style={[styles.section, styles.px]} testID="services-preview-section">
          <View style={styles.sectionHead}>
            <View style={{ flex: 1 }}>
              <Text style={styles.kicker}>OUR SERVICES</Text>
              <Text style={styles.h1}>Everything for windows, doors & interiors</Text>
            </View>
            <Pressable onPress={gotoServices} testID="services-view-all">
              <Text style={styles.viewAll}>View all</Text>
            </Pressable>
          </View>
          <View style={styles.grid}>
            {SERVICES.slice(0, 4).map((s) => (
              <Pressable
                key={s.id}
                testID={`home-service-${s.id}`}
                style={styles.serviceCard}
                onPress={gotoContact}
              >
                <Image source={{ uri: s.image }} style={styles.serviceImg} contentFit="cover" transition={200} />
                <View style={styles.serviceBody}>
                  <Text style={styles.serviceTitle} numberOfLines={1}>{s.title}</Text>
                  <Text style={styles.serviceDesc} numberOfLines={2}>{s.description}</Text>
                  <Text style={styles.serviceCta}>Get Quote  →</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </View>

        {/* WHY CHOOSE US */}
        <View style={[styles.sectionDark]} testID="why-choose-us-section">
          <View style={styles.px}>
            <Text style={[styles.kicker, { color: colors.brandPrimary }]}>WHY CHOOSE US</Text>
            <Text style={[styles.h1, { color: colors.onSurfaceInverse }]}>
              Built on quality, delivered on trust
            </Text>
            <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
              {WHY_CHOOSE_US.map((w) => (
                <View key={w.title} style={styles.whyRow}>
                  <View style={styles.whyIcon}>
                    <Feather name={w.icon as any} size={18} color={colors.brandPrimary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.whyTitle}>{w.title}</Text>
                    <Text style={styles.whyDesc}>{w.desc}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* TESTIMONIALS */}
        <View style={styles.section} testID="testimonials-section">
          <View style={styles.px}>
            <Text style={styles.kicker}>CLIENT REVIEWS</Text>
            <Text style={styles.h1}>What our clients say</Text>
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: spacing.md, paddingTop: spacing.lg }}
            snapToInterval={WIN_W - spacing.lg * 2 + spacing.md}
            decelerationRate="fast"
          >
            {testimonials.map((t) => (
              <View key={t.id} style={[styles.reviewCard, { width: WIN_W - spacing.lg * 2 }]}>
                <View style={{ flexDirection: 'row', gap: 2 }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Feather key={i} name="star" size={14} color={colors.brandPrimary} />
                  ))}
                </View>
                <Text style={styles.reviewQuote}>{'\u201C'}{t.quote}{'\u201D'}</Text>
                <View>
                  <Text style={styles.reviewName}>{t.name}</Text>
                  <Text style={styles.reviewMeta}>{t.role ? `${t.role} · ` : ''}{t.location}</Text>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* CTA STRIP */}
        <View style={[styles.section, styles.px]}>
          <View style={styles.ctaStrip}>
            <Text style={styles.ctaStripTitle}>Ready to upgrade your space?</Text>
            <Text style={styles.ctaStripSub}>Request a free quote — no obligations.</Text>
            <View style={{ flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', marginTop: spacing.md }}>
              <PrimaryButton testID="cta-request-quote" label="Request Free Quote" icon="edit-3" onPress={gotoContact} />
              <PrimaryButton testID="cta-view-work" label="View Our Work" icon="image" onPress={gotoGallery} variant="outline" />
            </View>
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer} testID="footer">
          <Text style={styles.footerBrand}>A2Z WINDOW AND DOOR INTERIOR CO.</Text>
          <Text style={styles.footerDesc}>
            Premium windows, doors and interior solutions for homes and businesses.
          </Text>

          <Text style={styles.footerHead}>Quick Links</Text>
          <Pressable onPress={gotoServices}><Text style={styles.footerLink}>Services</Text></Pressable>
          <Pressable onPress={gotoProducts}><Text style={styles.footerLink}>Products</Text></Pressable>
          <Pressable onPress={gotoGallery}><Text style={styles.footerLink}>Gallery</Text></Pressable>
          <Pressable onPress={gotoContact}><Text style={styles.footerLink}>Contact</Text></Pressable>

          <Text style={styles.footerHead}>Contact</Text>
          <Pressable onPress={openCall}><Text style={styles.footerLink}>{CONTACT.phone}</Text></Pressable>
          <Pressable onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)}>
            <Text style={styles.footerLink}>{CONTACT.email}</Text>
          </Pressable>
          <Text style={styles.footerLink}>{CONTACT.address}</Text>

          <View style={styles.socialRow}>
            <Pressable style={styles.socialBtn} onPress={openWhatsApp}><Feather name="message-circle" size={16} color={colors.onSurfaceInverse} /></Pressable>
            <Pressable style={styles.socialBtn} onPress={() => Linking.openURL('https://www.facebook.com')}><Feather name="facebook" size={16} color={colors.onSurfaceInverse} /></Pressable>
            <Pressable style={styles.socialBtn} onPress={() => Linking.openURL('https://www.instagram.com')}><Feather name="instagram" size={16} color={colors.onSurfaceInverse} /></Pressable>
          </View>

          <Text style={styles.copy}>© 2026 A2Z WINDOW AND DOOR INTERIOR COMPANY. All Rights Reserved.</Text>
        </View>
      </ScrollView>

      <FloatingActions />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  section: { paddingTop: spacing.xxl },
  sectionDark: { backgroundColor: colors.surfaceInverse, paddingVertical: spacing.xxxl, marginTop: spacing.xxl },
  px: { paddingHorizontal: spacing.lg },

  // Hero
  hero: { height: 560, backgroundColor: '#000' },
  heroImg: { ...StyleSheet.absoluteFillObject },
  heroContent: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroKicker: {
    color: colors.brandPrimary,
    fontSize: 11,
    letterSpacing: 2,
    fontWeight: '700',
  },
  heroTitle: {
    color: colors.onSurfaceInverse,
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 40,
    fontWeight: '700',
  },
  heroSub: { color: 'rgba(255,255,255,0.9)', fontSize: 14, lineHeight: 21 },
  heroCtas: { marginTop: spacing.sm, gap: spacing.md, alignItems: 'flex-start' },
  heroSecondaryRow: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap' },
  heroGhost: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  heroGhostText: { color: colors.onSurfaceInverse, fontSize: 12, fontWeight: '600' },

  // Trust
  trustChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    backgroundColor: colors.surfaceSecondary,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  trustText: { color: colors.onSurface, fontSize: 12, fontWeight: '600' },

  // Section
  sectionHead: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  kicker: { fontSize: 11, letterSpacing: 2, fontWeight: '700', color: colors.brandPrimary },
  h1: { fontFamily: fonts.display, fontSize: 26, color: colors.onSurface, marginTop: spacing.xs, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 22, color: colors.onSurfaceSecondary, marginTop: spacing.md },
  viewAll: { color: colors.brandPrimary, fontSize: 12, fontWeight: '700', letterSpacing: 0.4 },

  aboutImg: {
    width: '100%',
    height: 220,
    borderRadius: radius.md,
    marginTop: spacing.lg,
    backgroundColor: colors.surfaceTertiary,
  },

  // Services grid
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, marginTop: spacing.lg },
  serviceCard: {
    width: (WIN_W - spacing.lg * 2 - spacing.md) / 2,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    ...shadow.soft,
  },
  serviceImg: { width: '100%', height: 110, backgroundColor: colors.surfaceTertiary },
  serviceBody: { padding: spacing.md, gap: 4 },
  serviceTitle: { fontSize: 14, fontWeight: '700', color: colors.onSurface },
  serviceDesc: { fontSize: 12, color: colors.muted, lineHeight: 17 },
  serviceCta: { color: colors.brandPrimary, fontSize: 12, fontWeight: '700', marginTop: 6 },

  // Why choose
  whyRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  whyIcon: {
    width: 40, height: 40, borderRadius: radius.sm,
    backgroundColor: 'rgba(212,175,55,0.14)',
    alignItems: 'center', justifyContent: 'center',
  },
  whyTitle: { color: colors.onSurfaceInverse, fontSize: 15, fontWeight: '700' },
  whyDesc: { color: 'rgba(255,255,255,0.72)', fontSize: 13, lineHeight: 19, marginTop: 2 },

  // Reviews
  reviewCard: {
    padding: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSecondary,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.md,
  },
  reviewQuote: { fontSize: 14, lineHeight: 22, color: colors.onSurfaceSecondary, fontStyle: 'italic' },
  reviewName: { fontWeight: '700', color: colors.onSurface, fontSize: 14 },
  reviewMeta: { color: colors.muted, fontSize: 12, marginTop: 2 },

  // CTA strip
  ctaStrip: {
    marginTop: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.brandPrimary,
    backgroundColor: 'rgba(212,175,55,0.06)',
  },
  ctaStripTitle: { fontFamily: fonts.display, fontSize: 22, fontWeight: '700', color: colors.onSurface },
  ctaStripSub: { color: colors.muted, marginTop: 4, fontSize: 13 },

  // Footer
  footer: {
    marginTop: spacing.xxl,
    backgroundColor: '#0d0d0d',
    padding: spacing.xl,
    gap: 6,
  },
  footerBrand: { color: colors.brandPrimary, fontFamily: fonts.display, fontSize: 18, fontWeight: '700', letterSpacing: 0.5 },
  footerDesc: { color: 'rgba(255,255,255,0.7)', fontSize: 13, lineHeight: 19, marginBottom: spacing.md },
  footerHead: { color: colors.onSurfaceInverse, fontWeight: '700', marginTop: spacing.md, marginBottom: 4, fontSize: 13, letterSpacing: 0.6 },
  footerLink: { color: 'rgba(255,255,255,0.72)', fontSize: 13, paddingVertical: 3 },
  socialRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.lg },
  socialBtn: {
    width: 36, height: 36, borderRadius: 999,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  copy: { color: 'rgba(255,255,255,0.5)', fontSize: 11, marginTop: spacing.lg, textAlign: 'center' },
});
