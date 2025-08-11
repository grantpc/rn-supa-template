import { useEffect } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { useSession } from './useSession';

// Route groups: (auth) is public, (app) is private
export function useAuthRedirect() {
  const { session, loading } = useSession();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    const inAuthGroup = segments[0] === '(auth)';
    const inAppGroup = segments[0] === '(app)';

    if (session) {
      // If authenticated and not currently in the app group, send to app
      if (!inAppGroup) {
        router.replace('/(app)');
      }
      return;
    }

    // Not authenticated: ensure we are inside the auth group
    if (!inAuthGroup) {
      router.replace('/(auth)/login');
      return;
    }
  }, [session, loading, segments, router]);
}
