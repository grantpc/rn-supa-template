import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import FormTextInput from '../../components/FormTextInput';
import Button from '../../components/Button';
import { supa } from '../../lib/supabase';
import Constants from 'expo-constants';
import { useTheme } from '@react-navigation/native';
import BackButton from '../../components/BackButton';
import { useToast } from '../../components/Toast';
import { ScreenFormContainer } from '../../components/ScreenFormContainer';

const schema = z.object({ email: z.string().email('Enter a valid email') });
type Payload = z.infer<typeof schema>;

export default function ForgotPassword() {
  const { colors } = useTheme();
  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<Payload>({ resolver: zodResolver(schema) });
  const [message, setMessage] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useToast();

  const sendReset = async ({ email }: Payload) => {
    setMessage(undefined);
    setSubmitting(true);
    try {
      const redirectTo = Constants.expoConfig?.extra
        ?.PASSWORD_REDIRECT_SCHEME as string;
      const { error } = await supa.auth.resetPasswordForEmail(email, {
        redirectTo,
      });
      const msg = error
        ? 'Could not send reset email. Try again.'
        : 'Check your email for a reset link.';
      setMessage(msg);
      showToast(msg, { type: error ? 'error' : 'success' });
    } finally {
      setSubmitting(false);
    }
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
        <BackButton />
        {/* <Logo /> */}
        <Text
          style={{
            fontSize: 24,
            fontWeight: '800',
            marginBottom: 16,
            color: colors.text,
          }}
        >
          Forgot password
        </Text>

        {/* Submit result now shown via toast */}
        <FormTextInput
          label="Account email"
          keyboardType="email-address"
          onChangeText={t => setValue('email', t, { shouldValidate: true })}
          error={errors.email?.message}
        />
        <Button
          title="Send reset link"
          onPress={handleSubmit(sendReset)}
          loading={submitting}
        />
      </View>
    </ScreenFormContainer>
  );
}
