/**
 * ChartXpert AI - Theme System
 * Professional color schemes for trading charts
 */

import { ThemeConfig } from '../types';

export const DarkTheme: ThemeConfig = {
  name: 'Dark',
  styles: {
    backgroundColor: '#131722',
    gridColor: '#1e222d',
    textColor: '#d1d4dc',
    upColor: '#26a69a',
    downColor: '#ef5350',
    volumeUpColor: 'rgba(38, 166, 154, 0.5)',
    volumeDownColor: 'rgba(239, 83, 80, 0.5)',
    crosshairColor: '#758696',
    borderColor: '#2a2e39',
  },
};

export const LightTheme: ThemeConfig = {
  name: 'Light',
  styles: {
    backgroundColor: '#ffffff',
    gridColor: '#e1e3eb',
    textColor: '#131722',
    upColor: '#089981',
    downColor: '#f23645',
    volumeUpColor: 'rgba(8, 153, 129, 0.5)',
    volumeDownColor: 'rgba(242, 54, 69, 0.5)',
    crosshairColor: '#9598a1',
    borderColor: '#d1d4dc',
  },
};

export const CyberpunkTheme: ThemeConfig = {
  name: 'Cyberpunk',
  styles: {
    backgroundColor: '#0a0e27',
    gridColor: '#1a1e3f',
    textColor: '#00ffff',
    upColor: '#00ff9f',
    downColor: '#ff006e',
    volumeUpColor: 'rgba(0, 255, 159, 0.3)',
    volumeDownColor: 'rgba(255, 0, 110, 0.3)',
    crosshairColor: '#00ffff',
    borderColor: '#2a2e5f',
  },
};

export const MatrixTheme: ThemeConfig = {
  name: 'Matrix',
  styles: {
    backgroundColor: '#000000',
    gridColor: '#0d3d0d',
    textColor: '#00ff00',
    upColor: '#00ff00',
    downColor: '#ff0000',
    volumeUpColor: 'rgba(0, 255, 0, 0.3)',
    volumeDownColor: 'rgba(255, 0, 0, 0.3)',
    crosshairColor: '#00ff00',
    borderColor: '#003300',
  },
};

export const OceanTheme: ThemeConfig = {
  name: 'Ocean',
  styles: {
    backgroundColor: '#001f3f',
    gridColor: '#003d5c',
    textColor: '#7fdbff',
    upColor: '#39cccc',
    downColor: '#ff851b',
    volumeUpColor: 'rgba(57, 204, 204, 0.3)',
    volumeDownColor: 'rgba(255, 133, 27, 0.3)',
    crosshairColor: '#7fdbff',
    borderColor: '#004466',
  },
};

export const SunsetTheme: ThemeConfig = {
  name: 'Sunset',
  styles: {
    backgroundColor: '#1a0a2e',
    gridColor: '#2d1b4e',
    textColor: '#ffd700',
    upColor: '#ff6b35',
    downColor: '#8338ec',
    volumeUpColor: 'rgba(255, 107, 53, 0.3)',
    volumeDownColor: 'rgba(131, 56, 236, 0.3)',
    crosshairColor: '#ffd700',
    borderColor: '#3d2b6e',
  },
};

export const NordTheme: ThemeConfig = {
  name: 'Nord',
  styles: {
    backgroundColor: '#2e3440',
    gridColor: '#3b4252',
    textColor: '#eceff4',
    upColor: '#a3be8c',
    downColor: '#bf616a',
    volumeUpColor: 'rgba(163, 190, 140, 0.3)',
    volumeDownColor: 'rgba(191, 97, 106, 0.3)',
    crosshairColor: '#88c0d0',
    borderColor: '#4c566a',
  },
};

export const DraculaTheme: ThemeConfig = {
  name: 'Dracula',
  styles: {
    backgroundColor: '#282a36',
    gridColor: '#44475a',
    textColor: '#f8f8f2',
    upColor: '#50fa7b',
    downColor: '#ff5555',
    volumeUpColor: 'rgba(80, 250, 123, 0.3)',
    volumeDownColor: 'rgba(255, 85, 85, 0.3)',
    crosshairColor: '#bd93f9',
    borderColor: '#6272a4',
  },
};

export const Themes = {
  Dark: DarkTheme,
  Light: LightTheme,
  Cyberpunk: CyberpunkTheme,
  Matrix: MatrixTheme,
  Ocean: OceanTheme,
  Sunset: SunsetTheme,
  Nord: NordTheme,
  Dracula: DraculaTheme,
};
