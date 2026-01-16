// /components/AggressiveHDRBlocker.tsx
'use client';

import { useEffect } from 'react';

export default function AggressiveHDRBlocker() {
  useEffect(() => {
    // Block ALL image loads that might be HDR
    const originalImageSrc = Object.getOwnPropertyDescriptor(Image.prototype, 'src');
    
    if (originalImageSrc) {
      Object.defineProperty(Image.prototype, 'src', {
        set(value) {
          if (typeof value === 'string' && value.includes('.hdr')) {
            console.warn('Blocked HDR image src:', value);
            return;
          }
          originalImageSrc.set?.call(this, value);
        },
        get() {
          return originalImageSrc.get?.call(this);
        }
      });
    }

    return () => {
      if (originalImageSrc) {
        Object.defineProperty(Image.prototype, 'src', originalImageSrc);
      }
    };
  }, []);

  return null;
}