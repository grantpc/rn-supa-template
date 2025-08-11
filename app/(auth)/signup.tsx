import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema } from '../../lib/form';
import { supa } from '../../lib/supabase';
import FormTextInput from '../../components/FormTextInput';
import Button from '../../components/Button';
import ErrorMessage from '../../components/ErrorMessage';
import { Link } from 'expo-router';
import Constants from 'expo-constants';
import { useTheme } from '@react-navigation/native';
import { useToast } from '../../components/Toast';
import { ScreenFormContainer } from '../../components/ScreenFormContainer';
import Logo from '../../components/Logo';

type Signup = { email: string; password: string };

export default function SignupScreen() {
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | undefined>();
  const [success, setSuccess] = useState<string | undefined>();
  const {
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<Signup>({
    resolver: zodResolver(signupSchema),
  });
  const { colors } = useTheme();
  const { showToast } = useToast();

  const onSubmit = async (data: Signup) => {
    setServerError(undefined);
    setSuccess(undefined);
    setSubmitting(true);
    try {
      const redirectTo = Constants.expoConfig?.extra
        ?.PASSWORD_REDIRECT_SCHEME as string;
      const { error } = await supa.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          // emailRedirectTo: redirectTo,
          data: {
            full_name: 'John Doe', // TODO: add full name
          },
        },
      });
      if (error) {
        if (error.message.toLowerCase().includes('already registered')) {
          setServerError('That email is already registered.');
          showToast('That email is already registered.', { type: 'error' });
        } else {
          setServerError('Could not create account. Please try again.');
          showToast('Could not create account. Please try again.', {
            type: 'error',
          });
        }
      } else {
        setSuccess('Check your email to confirm your account.');
        showToast('Check your email to confirm your account.', {
          type: 'success',
        });
      }
    } catch {
      setServerError('Unexpected error. Please try again.');
      showToast('Unexpected error. Please try again.', { type: 'error' });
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
        <Logo size={164} style={{ marginBottom: 64 }} />
        <Text
          style={{
            fontSize: 24,
            fontWeight: '800',
            marginBottom: 16,
            color: colors.text,
          }}
        >
          Create account
        </Text>

        {/* Submit result now shown via toast */}
        <FormTextInput
          label="Email"
          keyboardType="email-address"
          onChangeText={t => setValue('email', t, { shouldValidate: true })}
          error={errors.email?.message}
        />
        <FormTextInput
          label="Password"
          secureTextEntry
          onChangeText={t => setValue('password', t, { shouldValidate: true })}
          error={errors.password?.message}
        />
        <Button
          title="Sign up"
          onPress={handleSubmit(onSubmit)}
          loading={submitting}
        />
        <View style={{ marginTop: 16 }}>
          <Link href="/(auth)/login" style={{ color: colors.text }}>
            Already have an account? Log in
          </Link>
        </View>
      </View>
    </ScreenFormContainer>
  );
}
