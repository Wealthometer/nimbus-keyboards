// /components/EnvironmentDisabler.tsx
'use client';

import { useEffect } from 'react';

type DreiModule = {
  useEnvironment?: () => unknown;
};

type WindowWithModules = Window & {
  useEnvironment?: () => unknown;
  __modules?: Record<string, DreiModule>;
};

export default function EnvironmentDisabler() {
  useEffect(() => {
    console.log('🔄 EnvironmentDisabler activated');
    
    const win = window as WindowWithModules;
    
    // Store original if it exists
    const originalUseEnvironment = win.useEnvironment;
    
    // Create a no-op function
    const disabledUseEnvironment = () => {
      console.log('⚠️ useEnvironment disabled - returning null');
      return null;
    };
    
    // Override if it exists
    if (typeof originalUseEnvironment === 'function') {
      win.useEnvironment = disabledUseEnvironment;
      console.log('✅ Patched window.useEnvironment');
    }
    
    // Also try to find and patch modules
    if (win.__modules) {
      Object.entries(win.__modules).forEach(([key, module]) => {
        if (key.includes('useEnvironment') && typeof module.useEnvironment === 'function') {
          module.useEnvironment = disabledUseEnvironment;
          console.log(`✅ Patched module: ${key}`);
        }
      });
    }

    return () => {
      // Restore original
      if (typeof originalUseEnvironment === 'function') {
        win.useEnvironment = originalUseEnvironment;
      }
    };
  }, []);

  return null;
}