// /components/HDRDetector.tsx
'use client';

import { useEffect } from 'react';

export default function HDRDetector() {
  useEffect(() => {
    const stackTrace = new Error().stack;
    console.log('🕵️ HDRDetector loaded from:', stackTrace);
    
    // This will help identify which component is causing the issue
  }, []);
  
  return null;
}