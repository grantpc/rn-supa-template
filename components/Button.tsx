import React from 'react';
import { ActivityIndicator, Pressable, Text } from 'react-native';
import { useTheme } from '@react-navigation/native';

type Props = {
  title: string;
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
};

export default function Button({ title, onPress, loading, disabled }: Props) {
  const { colors } = useTheme();
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      style={{
        backgroundColor: isDisabled ? colors.border : colors.primary,
        borderRadius: 10,
        padding: 14,
        alignItems: 'center',
      }}
    >
      {loading ? (
        <ActivityIndicator color={colors.background} />
      ) : (
        <Text style={{ color: colors.background, fontWeight: '700' }}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}
