// /components/NoHDRCanvas.tsx
'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Preload } from '@react-three/drei';
import { Suspense } from 'react';
import * as THREE from 'three';

interface NoHDRCanvasProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  cameraPosition?: [number, number, number];
}

export default function NoHDRCanvas({ 
  children, 
  className, 
  style, 
  cameraPosition = [0, 0, 5] 
}: NoHDRCanvasProps) {
  return (
    <div className={className} style={style}>
      <Canvas
        gl={{
          antialias: true,
          powerPreference: "high-performance" as WebGLPowerPreference,
        }}
        camera={{ position: cameraPosition, fov: 50 }}
      >
        <Suspense fallback={null}>
          {/* Simple lighting - NO Environment component at all */}
          <ambientLight intensity={0.6} />
          <directionalLight 
            position={[5, 10, 7.5]} 
            intensity={1}
            castShadow
          />
          <pointLight 
            position={[-10, -10, -10]} 
            intensity={0.3}
          />
          
          {/* HemisphereLight with correct props */}
          <hemisphereLight 
            args={['#4466ff', '#224422', 0.5]} // skyColor, groundColor, intensity
          />
          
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