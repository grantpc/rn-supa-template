import React from 'react';
import { TextInput, View, Text, TextInputProps } from 'react-native';
import { useTheme } from '@react-navigation/native';

type Props = TextInputProps & {
  label?: string;
  error?: string;
};

export default function FormTextInput({ label, error, style, ...rest }: Props) {
  const { colors } = useTheme();

  return (
    <View style={{ marginBottom: 12 }}>
      {!!label && (
        <Text
          style={{ marginBottom: 6, fontWeight: '600', color: colors.text }}
        >
          {label}
        </Text>
      )}
      <TextInput
        {...rest}
        placeholderTextColor={colors.border}
        style={[
          {
            borderWidth: 1,
            borderColor: error ? 'crimson' : colors.border,
            borderRadius: 8,
            padding: 12,
            color: colors.text,
            backgroundColor: colors.card,
          },
          style,
        ]}
        autoCapitalize="none"
      />
      {!!error && (
        <Text style={{ color: 'crimson', marginTop: 6 }}>{error}</Text>
      )}
    </View>
  );
}
