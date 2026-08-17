import React from 'react';
import { Pressable, StyleSheet, View, Linking, Platform } from 'react-native';
import { Feather, FontAwesome } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, shadow, spacing } from '../theme';
import { CONTACT } from '../theme';

export const openWhatsApp = () => {
  const msg = encodeURIComponent(CONTACT.whatsappMessage);
  const number = CONTACT.whatsapp.replace(/[^0-9]/g, '');
  const url = `https://wa.me/${number}?text=${msg}`;
  Linking.openURL(url).catch(() => {});
};

export const openCall = () => {
  Linking.openURL(`tel:${CONTACT.phoneRaw}`).catch(() => {});
};

export default function FloatingActions() {
  const onWhats = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    openWhatsApp();
  };
  const onCall = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    openCall();
  };

  return (
    <View style={styles.wrap} pointerEvents="box-none">
      <Pressable
        testID="floating-call-button"
        onPress={onCall}
        style={({ pressed }) => [styles.btn, styles.call, pressed && styles.pressed]}
      >
        <Feather name="phone" size={22} color={colors.onBrandPrimary} />
      </Pressable>
      <Pressable
        testID="floating-whatsapp-button"
        onPress={onWhats}
        style={({ pressed }) => [styles.btn, styles.whats, pressed && styles.pressed]}
      >
        <FontAwesome name="whatsapp" size={26} color="#fff" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xl,
    gap: spacing.md,
    alignItems: 'flex-end',
  },
  btn: {
    width: 54,
    height: 54,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadow.strong,
  },
  call: { backgroundColor: colors.brandPrimary },
  whats: { backgroundColor: '#25D366' },
  pressed: { opacity: 0.85, transform: [{ scale: 0.96 }] },
});
