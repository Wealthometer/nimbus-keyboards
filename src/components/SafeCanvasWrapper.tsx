// /components/SafeCanvasWrapper.tsx
'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload } from '@react-three/drei';
import { Suspense } from 'react';
import SimpleLighting from './SimpleLighting';

interface SafeCanvasWrapperProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function SafeCanvasWrapper({ 
  children, 
  className, 
  style 
}: SafeCanvasWrapperProps) {
  return (
    <div className={className} style={style}>
      <Canvas
        gl={{
          antialias: true,
          powerPreference: "high-performance" as WebGLPowerPreference,
        }}
        camera={{ position: [0, 0, 5], fov: 50 }}
      >
        <Suspense fallback={null}>
          <SimpleLighting />
          {children}
          <OrbitControls 
            enableZoom={true}
            enablePan={true}
            enableRotate={true}
            maxPolarAngle={Math.PI}
            minPolarAngle={0}
          />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
}