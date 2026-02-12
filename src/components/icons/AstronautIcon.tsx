import React from 'react';
import { Path, Svg, Circle } from 'react-native-svg';

export function AstronautIcon({ color = '#8A8888' }: { color?: string }) {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <Circle cx="12" cy="8" r="4" fill={color} />
      <Path
        d="M12 12c-3 0-6 2-6 5v2h12v-2c0-3-3-5-6-5z"
        fill={color}
      />
      <Path
        d="M8 6h8M8 10h8M6 14h12"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </Svg>
  );
}

