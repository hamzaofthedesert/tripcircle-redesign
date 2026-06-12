import React, { useEffect } from 'react';
import { TouchableOpacity, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
  interpolateColor,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/design';

interface PulseButtonProps {
  onPress: () => void;
  icon?: string;
  color?: string;
  size?: number;
}

const AnimatedTouchable = Animated.createAnimatedComponent(TouchableOpacity);

/**
 * Button with a breathing pulse ring animation.
 * The ring expands and fades, like it's alive.
 */
export default function PulseButton({
  onPress,
  icon = 'chatbubbles',
  color = '#A78BFA',
  size = 52,
}: PulseButtonProps) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, { duration: 2000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const ringStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      pulse.value,
      [0, 1],
      [`${color}30`, `${color}00`]
    ),
    shadowOpacity: 0.4 - pulse.value * 0.4,
    shadowRadius: 8 + pulse.value * 20,
  }));

  return (
    <AnimatedTouchable
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.button,
        { width: size, height: size, borderRadius: size / 2, borderColor: `${color}40` },
        ringStyle,
      ]}
    >
      <Ionicons name={icon as any} size={size * 0.4} color={color} />
    </AnimatedTouchable>
  );
}

const styles = StyleSheet.create({
  button: {
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#A78BFA',
    shadowOffset: { width: 0, height: 0 },
  },
});
