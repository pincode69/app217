import React from 'react';
import { Path, Svg } from 'react-native-svg';

export function MenuEventIcon({ color = '#8A8888' }: { color?: string }) {
  return (
    <Svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <Path
        d="M20 7.4v10.5c0 1.7-1.3 3-3 3H5.9c0 1.1.9 2 2 2H18c2.2 0 4-1.8 4-4V9.4C22 8.3 21.1 7.4 20 7.4z"
        fill={color}
      />
      <Path
        d="M5 1.1v2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12.2c1.1 0 2-.9 2-2v-12c0-1.1-.9-2-2-2h-1v-2h-2v2H7v-2H5zm-1 7h12.2v9H4V8.1z"
        fill={color}
      />
      <Path
        d="M13.7 16.3l-2.4-1.4L9 16.3l.6-2.7-2.1-1.8 2.8-.2L11.4 9l1.1 2.5 2.8.3-2.1 1.8.5 2.7z"
        fill={color}
      />
    </Svg>
  );
}
