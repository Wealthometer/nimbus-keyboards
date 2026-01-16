// /components/SafeEnvironment.tsx
'use client';

import { Environment } from '@react-three/drei';
import { useEffect, useState } from 'react';

interface SafeEnvironmentProps {
  preset?: 'city' | 'night' | 'studio' | 'apartment' | 'warehouse' | 'park' | 'sunset';
  background?: boolean;
  blur?: number;
}

export default function SafeEnvironment({ 
  preset = 'city', 
  background = false, 
  blur = 0.5 
}: SafeEnvironmentProps) {
  const [envError, setEnvError] = useState(false);
  const [attempts, setAttempts] = useState(0);

  useEffect(() => {
    // Listen for global errors to detect Environment failures
    const errorHandler = (event: ErrorEvent) => {
      if (event.message.includes('Environment') || 
          event.message.includes('HDR') || 
          event.message.includes('potsdamer_platz')) {
        console.warn('Environment error detected, switching to fallback');
        setEnvError(true);
      }
    };

    window.addEventListener('error', errorHandler);
    return () => window.removeEventListener('error', errorHandler);
  }, []);

  // If we've had errors, use a simple fallback
  if (envError || attempts > 1) {
    return (
      <Environment background={background}>
        <color attach="background" args={['#1a1a1a']} />
        <hemisphereLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
      </Environment>
    );
  }

  // Try the preset, but it might fail
  return (
    <Environment
      preset={preset}
      background={background}
      blur={blur}
    />
  );
}