import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import FormTextInput from '../../components/FormTextInput';
import Button from '../../components/Button';
// import ErrorMessage from '../../components/ErrorMessage';
import { useToast } from '../../components/Toast';
import { loginSchema } from '../../lib/form';
import { supa } from '../../lib/supabase';
import { useAuthRedirect } from '../../hooks/useAuthRedirect';
import { Link } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { ScreenFormContainer } from '../../components/ScreenFormContainer';
import Logo from '../../components/Logo';

type Login = { email: string; password: string };

export default function LoginScreen() {
  useAuthRedirect();
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | undefined>();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<Login>({
    resolver: zodResolver(loginSchema),
  });
  const { colors } = useTheme();
  const { showToast } = useToast();

  const onSubmit = async (data: Login) => {
    setServerError(undefined);
    setSubmitting(true);
    try {
      const { error } = await supa.auth.signInWithPassword(data);
      if (error) {
        if (error.message.toLowerCase().includes('invalid')) {
          setServerError('Email or password is incorrect.');
          showToast('Email or password is incorrect.', { type: 'error' });
        } else {
          setServerError('Something went wrong. Please try again.');
          showToast('Something went wrong. Please try again.', {
            type: 'error',
          });
        }
      }
    } catch (e) {
      setServerError('Unexpected error. Check your connection and try again.');
      showToast('Unexpected error. Check your connection and try again.', {
        type: 'error',
      });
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
          Welcome back
        </Text>

        {/* Submit errors now shown via toast */}
        <FormTextInput
          label="Email"
          keyboardType="email-address"
          autoComplete="email"
          onChangeText={t => setValue('email', t, { shouldValidate: true })}
          error={errors.email?.message}
        />
        <FormTextInput
          label="Password"
          secureTextEntry
          autoComplete="password"
          onChangeText={t => setValue('password', t, { shouldValidate: true })}
          error={errors.password?.message}
        />
        <Button
          title="Log in"
          onPress={handleSubmit(onSubmit)}
          loading={submitting}
        />
        <View
          style={{
            marginTop: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}
        >
          <Link href="/(auth)/forgot-password" asChild>
            <Pressable>
              <Text style={{ color: colors.text }}>Forgot password?</Text>
            </Pressable>
          </Link>
          <Link href="/(auth)/signup" asChild>
            <Pressable>
              <Text style={{ color: colors.text }}>Create account</Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </ScreenFormContainer>
  );
}
