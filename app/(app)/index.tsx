import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Button from '../../components/Button';
import { supa } from '../../lib/supabase';
import { useAuthRedirect } from '../../hooks/useAuthRedirect';
import { useTheme } from '@react-navigation/native';

export default function MainScreen() {
  useAuthRedirect();
  const { colors } = useTheme();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    await supa.auth.signOut();
    setSigningOut(false);
  };

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        backgroundColor: colors.background,
      }}
    >
      <Text
        style={{
          fontSize: 22,
          fontWeight: '700',
          marginBottom: 12,
          color: colors.text,
        }}
      >
        You're in 🎉
      </Text>
      <Text
        style={{
          marginBottom: 24,
          color: colors.text,
        }}
      >
        This is your main page. Build from here.
      </Text>
      <Button
        title="Sign out"
        onPress={handleSignOut}
        loading={signingOut}
        disabled={signingOut}
      />
    </View>
  );
}
