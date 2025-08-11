import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Animated, Easing, Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '@react-navigation/native';

type ToastType = 'info' | 'success' | 'error';

type ToastOptions = {
  type?: ToastType;
  durationMs?: number;
};

type ToastItem = {
  id: number;
  message: string;
  options: ToastOptions;
};

type ToastContextValue = {
  showToast: (message: string, options?: ToastOptions) => void;
};

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
}

export const ToastProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();

  const [current, setCurrent] = useState<ToastItem | null>(null);
  const queueRef = useRef<ToastItem[]>([]);
  const anim = useRef(new Animated.Value(0)).current; // 0 hidden, 1 visible
  const idRef = useRef(1);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getColorsForType = (type: ToastType) => {
    switch (type) {
      case 'success':
        return { background: '#10b981', text: '#ffffff' };
      case 'error':
        return { background: '#ef4444', text: '#ffffff' };
      default:
        return { background: colors.notification, text: colors.background };
    }
  };

  const dequeueAndShowNext = useCallback(() => {
    const next = queueRef.current.shift() ?? null;
    setCurrent(next);
    if (!next) return;
    Animated.timing(anim, {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      const durationMs = next.options.durationMs ?? 3000;
      hideTimeoutRef.current = setTimeout(() => {
        Animated.timing(anim, {
          toValue: 0,
          duration: 180,
          easing: Easing.in(Easing.cubic),
          useNativeDriver: true,
        }).start(() => {
          setCurrent(null);
          dequeueAndShowNext();
        });
      }, durationMs);
    });
  }, [anim]);

  const showToast = useCallback<ToastContextValue['showToast']>(
    (message, options) => {
      const item: ToastItem = {
        id: idRef.current++,
        message,
        options: { type: 'info', durationMs: 3000, ...(options ?? {}) },
      };
      queueRef.current.push(item);
      if (!current) {
        dequeueAndShowNext();
      }
    },
    [current, anim, dequeueAndShowNext]
  );

  const handleManualDismiss = useCallback(() => {
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    Animated.timing(anim, {
      toValue: 0,
      duration: 140,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      setCurrent(null);
      dequeueAndShowNext();
    });
  }, [anim, dequeueAndShowNext]);

  const value = useMemo(() => ({ showToast }), [showToast]);

  const translateY = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 0],
  });
  const opacity = anim;

  const type = (current?.options.type ?? 'info') as ToastType;
  const palette = getColorsForType(type);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Overlay */}
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          alignItems: 'center',
        }}
      >
        {current ? (
          <Animated.View
            style={{
              marginTop: insets.top + 8,
              opacity,
              transform: [{ translateY }],
              maxWidth: '92%',
            }}
            pointerEvents="box-none"
          >
            <Pressable
              onPress={handleManualDismiss}
              style={{
                backgroundColor: palette.background,
                paddingHorizontal: 14,
                paddingVertical: 12,
                borderRadius: 12,
                shadowColor: '#000',
                shadowOpacity: 0.2,
                shadowRadius: 6,
                shadowOffset: { width: 0, height: 3 },
                elevation: 3,
              }}
            >
              <Text style={{ color: palette.text, fontWeight: '700' }}>
                {current.message}
              </Text>
            </Pressable>
          </Animated.View>
        ) : null}
      </View>
    </ToastContext.Provider>
  );
};
