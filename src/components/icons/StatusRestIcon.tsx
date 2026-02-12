import React from 'react';
import { Circle, Svg } from 'react-native-svg';

export function StatusRestIcon({ color = '#666666' }: { color?: string }) {
  return (
    <Svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <Circle cx="8" cy="8" r="6" fill={color} />
    </Svg>
  );
}

