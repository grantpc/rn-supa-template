import React from 'react';
import { Image, ImageStyle, useColorScheme } from 'react-native';

type Props = {
  size?: number;
  style?: ImageStyle | ImageStyle[];
};

export default function Logo({ size = 96, style }: Props) {
  const colorScheme = useColorScheme();

  return (
    <Image
      source={
        colorScheme === 'dark'
          ? require('../assets/logo-dark.png')
          : require('../assets/logo-light.png')
      }
      style={[
        {
          width: size,
          height: size,
          alignSelf: 'center',
          borderRadius: size / 5,
        },
        style,
      ]}
      resizeMode="contain"
      accessible
      accessibilityLabel="App logo"
    />
  );
}
