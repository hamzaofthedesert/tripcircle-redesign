import React from 'react';
import { View, ViewStyle, Platform } from 'react-native';
import { Colors, Shadows } from '../constants/design';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  glow?: boolean;       // gold glow shadow
  intensity?: 'light' | 'medium' | 'heavy';
}

const INTENSITY_MAP = {
  light: { bg: 'rgba(255,255,255,0.04)', border: 'rgba(255,255,255,0.06)' },
  medium: { bg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.08)' },
  heavy: { bg: 'rgba(255,255,255,0.10)', border: 'rgba(255,255,255,0.12)' },
};

/**
 * Glassmorphic card — frosted blur aesthetic on dark backgrounds.
 * Uses semi-transparent backgrounds + subtle white borders.
 * In production, pair with expo-blur for true background blur.
 */
export default function GlassCard({
  children,
  style,
  glow = false,
  intensity = 'medium',
}: GlassCardProps) {
  const spec = INTENSITY_MAP[intensity];

  return (
    <View
      style={[
        {
          backgroundColor: spec.bg,
          borderRadius: 20,
          borderWidth: Platform.OS === 'web' ? 1 : 0.5,
          borderColor: spec.border,
          overflow: 'hidden',
        },
        glow ? Shadows.glow : Shadows.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}
