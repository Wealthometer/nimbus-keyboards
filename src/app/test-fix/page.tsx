// /app/test-fix/page.tsx
'use client';

import SafeCanvasWrapper from '@/components/SafeCanvasWrapper';

export default function TestFixPage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Test - No HDR Errors</h1>
      <p>This uses SafeCanvasWrapper which has SimpleLighting instead of Environment</p>
      
      <div style={{ width: '100%', height: '500px', marginTop: '20px' }}>
        <SafeCanvasWrapper>
          <mesh>
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial color="#ff3366" />
          </mesh>
          <mesh position={[2, 0, 0]}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <meshStandardMaterial color="#3366ff" />
          </mesh>
        </SafeCanvasWrapper>
      </div>
    </div>
  );
}
