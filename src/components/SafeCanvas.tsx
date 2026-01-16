// /components/SafeCanvas.tsx
'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, Preload } from '@react-three/drei';
import { Suspense, useState, useRef, useEffect } from 'react';

interface SafeCanvasProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export default function SafeCanvas({ children, className, style }: SafeCanvasProps) {
  const [hasError, setHasError] = useState(false);
  const [envError, setEnvError] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);

  // Handle WebGL context loss
  useEffect(() => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      console.warn('WebGL context lost');
      setHasError(true);
    };

    const handleContextRestored = () => {
      console.info('WebGL context restored');
      setHasError(false);
    };

    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    return () => {
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
    };
  }, []);

  // Monitor for environment errors
  useEffect(() => {
    const errorHandler = (event: ErrorEvent) => {
      if (event.message.includes('Environment') || event.message.includes('HDR')) {
        console.warn('Environment loading error detected, using fallback');
        setEnvError(true);
      }
    };

    window.addEventListener('error', errorHandler);
    return () => window.removeEventListener('error', errorHandler);
  }, []);

  if (hasError) {
    return (
      <div 
        className={className} 
        style={{
          background: '#1a1a1a', 
          color: 'white', 
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          ...style
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ marginBottom: '10px' }}>3D Viewer Temporarily Unavailable</h3>
          <p>Please refresh the page or try again later.</p>
          <button 
            onClick={() => setHasError(false)}
            style={{
              marginTop: '15px',
              padding: '10px 20px',
              background: '#007acc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div ref={canvasRef} className={className} style={{ position: 'relative', ...style }}>
      <Canvas
        onCreated={({ gl }) => {
          // Configure renderer
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance" as WebGLPowerPreference,
          preserveDrawingBuffer: false,
        }}
        camera={{ position: [0, 0, 5], fov: 50 }}
        onError={() => {
          setHasError(true);
        }}
      >
        <Suspense fallback={null}>
          {envError ? (
            // Fallback environment when preset fails
            <Environment background>
              <color attach="background" args={['#1a1a1a']} />
            </Environment>
          ) : (
            // Try city preset first
            <Environment preset="city" background blur={0.5} />
          )}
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