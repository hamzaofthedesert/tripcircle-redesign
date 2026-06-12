import React, { useMemo } from 'react';
import { View, StyleSheet } from 'react-native';

/**
 * Subtle grain/noise overlay using pre-computed dot positions.
 * Mimics film grain texture without requiring external image assets.
 * For production: replace with a noise PNG asset for better perf.
 */
const GRAIN_COUNT = 40;
const GRAIN_SIZE = 2;

// Pre-compute static dot positions (deterministic pseudo-random via seed)
function generateDots(count: number, seed: number) {
  const dots: { left: string; top: string; opacity: number }[] = [];
  let s = seed;
  for (let i = 0; i < count; i++) {
    s = (s * 16807) % 2147483647;
    const left = (s % 10000) / 100;
    s = (s * 16807) % 2147483647;
    const top = (s % 10000) / 100;
    s = (s * 16807) % 2147483647;
    const opacity = 0.15 + (s % 60) / 100; // 0.15–0.75
    dots.push({ left: `${left}%`, top: `${top}%`, opacity });
  }
  return dots;
}

export default function GrainOverlay({ opacity = 1 }: { opacity?: number }) {
  const dots = useMemo(() => generateDots(GRAIN_COUNT, 42), []);

  return (
    <View
      pointerEvents="none"
      style={[StyleSheet.absoluteFill, { opacity }]}
    >
      {dots.map((dot, i) => (
        <View
          key={i}
          style={{
            position: 'absolute',
            left: dot.left as any,
            top: dot.top as any,
            width: GRAIN_SIZE,
            height: GRAIN_SIZE,
            borderRadius: GRAIN_SIZE,
            backgroundColor: `rgba(255,255,255,${dot.opacity})`,
          }}
        />
      ))}
    </View>
  );
}
