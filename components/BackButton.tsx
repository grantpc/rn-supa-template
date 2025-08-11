import React from 'react';
import { Pressable, Text, StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  label?: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export default function BackButton({
  label = '← Back',
  onPress,
  style,
}: Props) {
  const { colors } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <Pressable
      onPress={onPress ?? (() => router.back())}
      hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      style={[
        {
          position: 'absolute',
          top: insets.top + 6,
          left: 12,
          paddingVertical: 6,
          paddingHorizontal: 10,
          borderRadius: 8,
        },
        style,
      ]}
    >
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>
        {label}
      </Text>
    </Pressable>
  );
}
