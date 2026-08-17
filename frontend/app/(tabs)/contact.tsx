import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Haptics from 'expo-haptics';

import StickyHeader from '@/src/components/StickyHeader';
import FloatingActions, { openCall, openWhatsApp } from '@/src/components/FloatingActions';
import { colors, spacing, radius, fonts, CONTACT } from '@/src/theme';

const SERVICE_OPTIONS = [
  'Aluminium Windows',
  'Aluminium Doors',
  'UPVC Windows & Doors',
  'Sliding Windows',
  'Sliding Doors',
  'Glass Doors',
  'Glass Windows',
  'Aluminium Partition',
  'Interior Work',
  'Balcony Enclosures',
  'Shower Glass Doors',
  'Other',
];

export default function ContactScreen() {
  const insets = useSafeAreaInsets();
  const [name, setName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [service, setService] = React.useState<string | null>(null);
  const [message, setMessage] = React.useState('');
  const [pickerOpen, setPickerOpen] = React.useState(false);

  const [submitting, setSubmitting] = React.useState(false);
  const [toast, setToast] = React.useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const showToast = (t: { type: 'ok' | 'err'; text: string }) => {
    setToast(t);
    setTimeout(() => setToast(null), 3500);
  };

  const onSubmit = async () => {
    if (!name.trim() || !phone.trim()) {
      showToast({ type: 'err', text: 'Please enter your name and phone number.' });
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`${process.env.EXPO_PUBLIC_BACKEND_URL}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email: email || null, service, message: message || null }),
      });
      if (!res.ok) throw new Error('failed');
      await res.json();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      showToast({ type: 'ok', text: 'Thanks! We will contact you shortly.' });
      setName('');
      setPhone('');
      setEmail('');
      setService(null);
      setMessage('');
    } catch {
      showToast({ type: 'err', text: 'Could not send. Please try again or call us.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={styles.root} testID="contact-screen">
      <StickyHeader title="Get In Touch" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={{ padding: spacing.lg, paddingBottom: insets.bottom + 160 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Contact info cards */}
          <View style={{ gap: spacing.md }}>
            <Pressable style={styles.infoCard} onPress={openCall} testID="contact-phone-row">
              <View style={styles.infoIcon}><Feather name="phone" size={16} color={colors.brandPrimary} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoLabel}>Phone</Text>
                <Text style={styles.infoValue}>{CONTACT.phone}</Text>
              </View>
              <Feather name="arrow-up-right" size={16} color={colors.muted} />
            </Pressable>
            <Pressable style={styles.infoCard} onPress={openWhatsApp} testID="contact-whatsapp-row">
              <View style={styles.infoIcon}><Feather name="message-circle" size={16} color={colors.brandPrimary} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoLabel}>WhatsApp</Text>
                <Text style={styles.infoValue}>{CONTACT.phone}</Text>
              </View>
              <Feather name="arrow-up-right" size={16} color={colors.muted} />
            </Pressable>
            <Pressable style={styles.infoCard} onPress={() => Linking.openURL(`mailto:${CONTACT.email}`)} testID="contact-email-row">
              <View style={styles.infoIcon}><Feather name="mail" size={16} color={colors.brandPrimary} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{CONTACT.email}</Text>
              </View>
              <Feather name="arrow-up-right" size={16} color={colors.muted} />
            </Pressable>
            <Pressable style={styles.infoCard} onPress={() => Linking.openURL(CONTACT.mapsUrl)} testID="contact-address-row">
              <View style={styles.infoIcon}><Feather name="map-pin" size={16} color={colors.brandPrimary} /></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.infoLabel}>Address</Text>
                <Text style={styles.infoValue}>{CONTACT.address}</Text>
              </View>
              <Feather name="arrow-up-right" size={16} color={colors.muted} />
            </Pressable>
          </View>

          {/* Form */}
          <Text style={styles.formHeading}>Request a Free Quote</Text>
          <Text style={styles.formSub}>Fill in the details and we{'\u2019'}ll get back to you within a business day.</Text>

          <View style={{ marginTop: spacing.lg, gap: spacing.md }}>
            <Field label="Customer Name">
              <TextInput
                testID="contact-name-input"
                value={name}
                onChangeText={setName}
                placeholder="Your full name"
                placeholderTextColor={colors.muted}
                style={styles.input}
              />
            </Field>
            <Field label="Phone Number">
              <TextInput
                testID="contact-phone-input"
                value={phone}
                onChangeText={setPhone}
                placeholder="+91 98765 43210"
                placeholderTextColor={colors.muted}
                keyboardType="phone-pad"
                style={styles.input}
              />
            </Field>
            <Field label="Email">
              <TextInput
                testID="contact-email-input"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                placeholderTextColor={colors.muted}
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </Field>
            <Field label="Requirement / Service">
              <Pressable
                testID="contact-service-picker"
                style={styles.input}
                onPress={() => setPickerOpen((v) => !v)}
              >
                <Text style={{ color: service ? colors.onSurface : colors.muted, flex: 1 }}>
                  {service ?? 'Select a service'}
                </Text>
                <Feather name={pickerOpen ? 'chevron-up' : 'chevron-down'} size={16} color={colors.muted} />
              </Pressable>
              {pickerOpen && (
                <View style={styles.pickerList} testID="contact-service-list">
                  {SERVICE_OPTIONS.map((o) => (
                    <Pressable
                      key={o}
                      testID={`contact-service-option-${o.replace(/\s+/g, '-').toLowerCase()}`}
                      onPress={() => {
                        setService(o);
                        setPickerOpen(false);
                      }}
                      style={({ pressed }) => [styles.pickerRow, pressed && { backgroundColor: colors.surfaceSecondary }]}
                    >
                      <Text style={{ color: colors.onSurface, fontSize: 14 }}>{o}</Text>
                      {service === o && <Feather name="check" size={16} color={colors.brandPrimary} />}
                    </Pressable>
                  ))}
                </View>
              )}
            </Field>
            <Field label="Message">
              <TextInput
                testID="contact-message-input"
                value={message}
                onChangeText={setMessage}
                placeholder="Tell us about your project…"
                placeholderTextColor={colors.muted}
                multiline
                numberOfLines={4}
                style={[styles.input, styles.textarea]}
              />
            </Field>

            <Pressable
              testID="contact-submit-button"
              disabled={submitting}
              onPress={onSubmit}
              style={({ pressed }) => [styles.submitBtn, pressed && { opacity: 0.9 }, submitting && { opacity: 0.7 }]}
            >
              {submitting ? (
                <ActivityIndicator color={colors.onBrandPrimary} />
              ) : (
                <>
                  <Feather name="send" size={16} color={colors.onBrandPrimary} />
                  <Text style={styles.submitText}>Request Free Quote</Text>
                </>
              )}
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {toast && (
        <View
          testID="contact-toast"
          style={[
            styles.toast,
            { bottom: insets.bottom + 100 },
            toast.type === 'ok' ? styles.toastOk : styles.toastErr,
          ]}
          pointerEvents="none"
        >
          <Feather
            name={toast.type === 'ok' ? 'check-circle' : 'alert-circle'}
            size={16}
            color={colors.onSurfaceInverse}
          />
          <Text style={styles.toastText}>{toast.text}</Text>
        </View>
      )}

      <FloatingActions />
    </View>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.surface },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    backgroundColor: colors.surface,
  },
  infoIcon: {
    width: 36, height: 36, borderRadius: radius.sm,
    backgroundColor: 'rgba(212,175,55,0.14)',
    alignItems: 'center', justifyContent: 'center',
  },
  infoLabel: { color: colors.muted, fontSize: 11, letterSpacing: 0.6, textTransform: 'uppercase' },
  infoValue: { color: colors.onSurface, fontSize: 14, fontWeight: '600', marginTop: 2 },

  formHeading: { fontFamily: fonts.display, fontSize: 24, fontWeight: '700', color: colors.onSurface, marginTop: spacing.xxl },
  formSub: { color: colors.muted, fontSize: 13, marginTop: 4 },

  label: { color: colors.onSurfaceSecondary, fontSize: 12, fontWeight: '600', marginBottom: 6, letterSpacing: 0.3 },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    minHeight: 48,
    color: colors.onSurface,
    fontSize: 14,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
  },
  textarea: { minHeight: 110, paddingTop: spacing.md, textAlignVertical: 'top' },

  pickerList: {
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  pickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.divider,
  },

  submitBtn: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    backgroundColor: colors.brandPrimary,
    paddingVertical: 14,
    borderRadius: radius.pill,
  },
  submitText: { color: colors.onBrandPrimary, fontWeight: '700', fontSize: 14, letterSpacing: 0.3 },

  toast: {
    position: 'absolute',
    left: spacing.lg, right: spacing.lg,
    padding: spacing.md,
    borderRadius: radius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  toastOk: { backgroundColor: colors.success },
  toastErr: { backgroundColor: colors.error },
  toastText: { color: colors.onSurfaceInverse, fontWeight: '600', flex: 1 },
});
