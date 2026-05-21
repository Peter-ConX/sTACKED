import React, { useEffect, useMemo } from 'react';
import { View, StyleSheet, Dimensions, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { colors } from '@/constants/theme';
import { getSkyPhase, isNightTime, getCelestialProgress } from '@/utils/timeOfDay';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SKY_HEIGHT = 220;

function Star({ x, y, size, delay }: { x: number; y: number; size: number; delay: number }) {
  const opacity = useSharedValue(0.3);
  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(1, { duration: 1500 + delay * 200, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);
  const style = useAnimatedStyle(() => ({ opacity: opacity.value }));
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: x,
          top: y,
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: '#fff',
        },
        style,
      ]}
    />
  );
}

function CelestialBody({ isNight, progress }: { isNight: boolean; progress: number }) {
  const size = isNight ? 44 : 56;
  const left = 24 + progress * (SCREEN_WIDTH - size - 48);
  const pulse = useSharedValue(1);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1.08, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, []);

  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
  }));

  return (
    <Animated.View style={[styles.celestialWrap, { left }, glowStyle]}>
      <Svg width={size + 40} height={size + 40}>
        <Defs>
          <RadialGradient id="glow" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor={isNight ? '#C8DCFF' : '#FFE4A0'} stopOpacity="0.9" />
            <Stop offset="60%" stopColor={isNight ? colors.moonGlow : colors.goldGlow} stopOpacity="0.4" />
            <Stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Circle cx={(size + 40) / 2} cy={(size + 40) / 2} r={(size + 40) / 2} fill="url(#glow)" />
        <Circle
          cx={(size + 40) / 2}
          cy={(size + 40) / 2}
          r={size / 2}
          fill={isNight ? '#E8EEF7' : '#F5D76E'}
        />
        {isNight && (
          <Circle cx={(size + 40) / 2 + 8} cy={(size + 40) / 2 - 4} r={size / 3} fill={colors.navy800} opacity={0.35} />
        )}
      </Svg>
    </Animated.View>
  );
}

const phaseGradients: Record<string, [string, string, string]> = {
  night: ['#050810', '#0A1020', '#0F1628'],
  evening: ['#0A0E1A', '#1a1535', '#2a1f4a'],
  sunset: ['#1a1030', '#4a2040', '#FF6B35'],
  afternoon: ['#0A1628', '#152040', '#1C3050'],
  noon: ['#0C1830', '#1a2848', '#2a4060'],
  morning: ['#0A1428', '#1a2840', '#D4AF37'],
  sunrise: ['#1a1030', '#FF8C42', '#F5D76E'],
};

export function DynamicSky({ children }: { children?: React.ReactNode }) {
  const [phase, setPhase] = React.useState(getSkyPhase());
  const night = isNightTime(phase);
  const progress = getCelestialProgress(new Date(), night);

  useEffect(() => {
    const interval = setInterval(() => setPhase(getSkyPhase()), 60000);
    return () => clearInterval(interval);
  }, []);

  const gradient = phaseGradients[phase] ?? phaseGradients.night;
  const stars = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        x: (i * 47 + 13) % (SCREEN_WIDTH - 20),
        y: 20 + (i * 23) % 100,
        size: 1 + (i % 3),
        delay: i,
      })),
    []
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={gradient} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
      {night && stars.map((s, i) => <Star key={i} {...s} />)}
      <CelestialBody isNight={night} progress={progress} />
      <View style={styles.ambientGlow} pointerEvents="none">
        <LinearGradient
          colors={night ? ['transparent', colors.moonGlow, 'transparent'] : ['transparent', colors.goldGlow, 'transparent']}
          style={styles.lightWash}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
        />
      </View>
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    minHeight: SKY_HEIGHT,
    overflow: 'hidden',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  celestialWrap: {
    position: 'absolute',
    top: 28,
    zIndex: 2,
  },
  ambientGlow: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  lightWash: {
    flex: 1,
    opacity: 0.5,
  },
  content: {
    paddingTop: 100,
    paddingHorizontal: 20,
    paddingBottom: 16,
    zIndex: 3,
  },
});
