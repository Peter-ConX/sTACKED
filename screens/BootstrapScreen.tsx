import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { Redirect } from 'expo-router';
import { colors } from '@/constants/theme';
import { ROUTES } from '@/constants/routes';
import { useOnboardingComplete, useIsHydrated } from '@/store';

export default function BootstrapScreen() {
  const onboardingComplete = useOnboardingComplete();
  const isHydrated = useIsHydrated();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isHydrated) {
      const t = setTimeout(() => setReady(true), 300);
      return () => clearTimeout(t);
    }
  }, [isHydrated]);

  if (!isHydrated || !ready) {
    return (
      <View style={styles.splash}>
        <ActivityIndicator size="large" color={colors.gold} />
      </View>
    );
  }

  if (!onboardingComplete) {
    return <Redirect href={ROUTES.ONBOARDING} />;
  }

  return <Redirect href={ROUTES.TABS} />;
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: colors.navy900,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
