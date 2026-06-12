import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/design';

interface DestinationHeroProps {
  imageUrl: string;
  title: string;
  startDate: string;
  endDate: string;
  status: string;
  days: number;
}

const STATUS_COLOR: Record<string, string> = {
  planning: Colors.gold,
  confirmed: '#60A5FA',
  ongoing: Colors.moss400,
  completed: Colors.text.tertiary,
};

/**
 * Full-bleed blurred destination photo hero.
 * Trip title in serif, dates italic, status badge.
 */
export default function DestinationHero({
  imageUrl,
  title,
  startDate,
  endDate,
  status,
  days,
}: DestinationHeroProps) {
  const router = useRouter();
  const statusColor = STATUS_COLOR[status] ?? Colors.gold;

  return (
    <View style={styles.hero}>
      {/* Blurred background image */}
      <Image source={{ uri: imageUrl }} style={styles.bgImage} blurRadius={15} />
      {/* Dark gradient overlay */}
      <View style={styles.overlay} />
      {/* Back button */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={styles.backBtn}
        activeOpacity={0.7}
      >
        <Ionicons name="arrow-back" size={20} color={Colors.text.primary} />
      </TouchableOpacity>
      {/* Content */}
      <View style={styles.content}>
        <View style={[styles.statusBadge, { backgroundColor: `${statusColor}20`, borderColor: `${statusColor}40` }]}>
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.dates}>
          {startDate} – {endDate} · {days} day{days !== 1 ? 's' : ''}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    height: 340,
    position: 'relative',
    overflow: 'hidden',
  },
  bgImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
    opacity: 0.55,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  backBtn: {
    position: 'absolute',
    top: 58,
    left: 16,
    zIndex: 3,
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    marginBottom: 12,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -1,
    lineHeight: 38,
    fontFamily: 'Georgia', // serif — fallback
  },
  dates: {
    fontSize: 14,
    color: Colors.text.secondary,
    marginTop: 8,
    fontStyle: 'italic',
    fontFamily: 'Georgia',
  },
});
