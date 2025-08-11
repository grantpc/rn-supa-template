import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import { useAuthRedirect } from '../hooks/useAuthRedirect';
import { useSession } from '../hooks/useSession';

export default function Index() {
  useAuthRedirect();
  const { loading, session } = useSession();

  console.log('User authenticated:', !!session);

  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      {loading ? <ActivityIndicator /> : null}
    </View>
  );
}
