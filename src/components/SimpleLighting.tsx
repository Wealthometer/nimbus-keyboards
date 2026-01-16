// /components/BasicLighting.tsx
'use client';

export default function BasicLighting() {
  return (
    <>
      {/* Simple lighting setup without HemisphereLight */}
      <ambientLight intensity={0.5} color="#ffffff" />
      
      {/* Main key light */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.8}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
      />
      
      {/* Fill light */}
      <directionalLight
        position={[-10, 5, -5]}
        intensity={0.3}
        color="#88aaff"
      />
      
      {/* Back light */}
      <pointLight
        position={[0, 5, -10]}
        intensity={0.2}
        color="#ffaa88"
      />
    </>
  );
}