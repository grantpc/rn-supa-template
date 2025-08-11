import {
  DarkTheme as NavDark,
  DefaultTheme as NavLight,
  Theme,
} from '@react-navigation/native';

export const LightTheme: Theme = {
  ...NavLight,
  colors: {
    ...NavLight.colors,
    background: '#ffffff',
    card: '#ffffff',
    text: '#111111',
    border: '#e5e5e5',
    primary: '#111111',
    notification: '#111111',
  },
};

export const DarkTheme: Theme = {
  ...NavDark,
  colors: {
    ...NavDark.colors,
    background: '#0b0b0b',
    card: '#0b0b0b',
    text: '#ffffff',
    border: '#2a2a2a',
    primary: '#ffffff',
    notification: '#ffffff',
  },
};
