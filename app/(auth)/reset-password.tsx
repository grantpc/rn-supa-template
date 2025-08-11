import React, { useState } from 'react';
import { View, Text } from 'react-native';
import Button from '../../components/Button';
import FormTextInput from '../../components/FormTextInput';
import ErrorMessage from '../../components/ErrorMessage';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { supa } from '../../lib/supabase';
import { useTheme } from '@react-navigation/native';
import { useToast } from '../../components/Toast';
import { ScreenFormContainer } from '../../components/ScreenFormContainer';
import Logo from '../../components/Logo';

const schema = z.object({ password: z.string().min(8, 'Min 8 characters') });
type Payload = z.infer<typeof schema>;

export default function ResetPassword() {
  const { colors } = useTheme();
  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<Payload>({ resolver: zodResolver(schema) });
  const [msg, setMsg] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();

  const update = async ({ password }: Payload) => {
    setLoading(true);
    setMsg(undefined);
    const { error } = await supa.auth.updateUser({ password });
    const resultMsg = error
      ? 'Could not update password. Try again.'
      : 'Password updated. You can now use it to log in.';
    setMsg(resultMsg);
    showToast(resultMsg, { type: error ? 'error' : 'success' });
    setLoading(false);
  };

  return (
    <ScreenFormContainer>
      <View
        style={{
          flex: 1,
          padding: 20,
          justifyContent: 'center',
          backgroundColor: colors.background,
        }}
      >
        {/* <Logo /> */}
        <Text
          style={{
            fontSize: 24,
            fontWeight: '800',
            marginBottom: 16,
            color: colors.text,
          }}
        >
          Set a new password
        </Text>

        <FormTextInput
          label="New password"
          secureTextEntry
          onChangeText={t => setValue('password', t, { shouldValidate: true })}
          error={errors.password?.message}
        />
        <Button
          title="Update password"
          onPress={handleSubmit(update)}
          loading={loading}
        />
      </View>
    </ScreenFormContainer>
  );
}
