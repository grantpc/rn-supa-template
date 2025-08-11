import React from 'react';
import { Text, View } from 'react-native';
export default function ErrorMessage({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <View
      style={{
        padding: 10,
        backgroundColor: '#fee2e2',
        borderRadius: 8,
        marginBottom: 12,
      }}
    >
      <Text style={{ color: '#991b1b' }}>{message}</Text>
    </View>
  );
}
