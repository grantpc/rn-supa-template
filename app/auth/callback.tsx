import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';

export default function AuthCallback() {
  const params = useLocalSearchParams();
  const router = useRouter();

  useEffect(() => {
    // Supabase passes access_token, refresh_token, type=recovery etc. in the URL
    // The supabase client will read & persist them automatically via deep link handling under the hood.
    // We just redirect to our "set new password" screen.
    const type = params.type;
    if (type === 'recovery') router.replace('/(auth)/reset-password');
    else router.replace('/(app)');
  }, [params, router]);

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <ActivityIndicator />
    </View>
  );
}
