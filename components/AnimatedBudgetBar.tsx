import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/design';

interface AnimatedBudgetBarProps {
  totalBudget: number;
  totalSpent: number;
  remaining: number;
  percentUsed: number;
  onDetailsPress?: () => void;
}

/**
 * Pornographic budget bar.
 * Thick, glowing amber, with an animated shimmer that slides across.
 */
export default function AnimatedBudgetBar({
  totalBudget,
  totalSpent,
  remaining,
  percentUsed,
  onDetailsPress,
}: AnimatedBudgetBarProps) {
  const shimmerPos = useSharedValue(-100);

  useEffect(() => {
    shimmerPos.value = withRepeat(
      withTiming(110, { duration: 2500, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const shimmerStyle = useAnimatedStyle(() => ({
    left: `${shimmerPos.value}%`,
  }));

  const isOverBudget = remaining < 0;
  const barWidth = Math.min(percentUsed, 100);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Budget</Text>
        {totalBudget > 0 && (
          <TouchableOpacity onPress={onDetailsPress} activeOpacity={0.7}>
            <Text style={styles.detailBtn}>Details →</Text>
          </TouchableOpacity>
        )}
      </View>

      {totalBudget > 0 ? (
        <>
          {/* Bar */}
          <View style={styles.barTrack}>
            <View style={[styles.barFill, { width: `${barWidth}%` }]}>
              {/* Shine streak */}
              <Animated.View style={[styles.shimmer, shimmerStyle]} />
            </View>
          </View>

          {/* Numbers */}
          <View style={styles.nums}>
            <View>
              <Text style={styles.numLabel}>SPENT</Text>
              <Text style={styles.numValue}>
                ${totalSpent.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </Text>
            </View>
            <View style={styles.numsRight}>
              <Text style={[styles.numLabel, { color: isOverBudget ? Colors.coral : Colors.moss400 }]}>
                {isOverBudget ? 'OVER' : 'REMAINING'}
              </Text>
              <Text style={[styles.numValue, { color: isOverBudget ? Colors.coral : Colors.moss400 }]}>
                ${Math.abs(remaining).toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              </Text>
            </View>
          </View>

          {/* Total */}
          <Text style={styles.totalLabel}>
            of ${totalBudget.toLocaleString()} budget
          </Text>
        </>
      ) : (
        <Text style={styles.noBudget}>No budget set yet. Tap "Details" to set one.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 28,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text.primary,
    letterSpacing: -0.3,
  },
  detailBtn: {
    fontSize: 12,
    color: Colors.gold,
    fontWeight: '600',
  },
  barTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.06)',
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
    backgroundColor: Colors.gold,
    shadowColor: Colors.gold,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 8,
    overflow: 'hidden',
  },
  shimmer: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: '30%',
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 4,
  },
  nums: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  numsRight: {
    alignItems: 'flex-end',
  },
  numLabel: {
    fontSize: 11,
    color: Colors.text.tertiary,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 2,
  },
  numValue: {
    fontSize: 24,
    fontWeight: '800',
    color: Colors.gold,
  },
  totalLabel: {
    fontSize: 12,
    color: Colors.text.tertiary,
    textAlign: 'center',
    marginTop: 8,
  },
  noBudget: {
    fontSize: 13,
    color: Colors.text.tertiary,
    textAlign: 'center',
    paddingVertical: 20,
  },
});
