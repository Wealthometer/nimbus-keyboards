// /components/HDRInterceptor.tsx
'use client';

import { useEffect } from 'react';

// Type-safe THREE.js interfaces
interface THREEWindow extends Window {
  THREE?: {
    Texture?: new () => unknown;
    DataTexture?: new (data: Uint8Array, width: number, height: number) => unknown;
    TextureLoader?: {
      prototype: {
        load: (
          url: string,
          onLoad?: (texture: unknown) => void,
          onProgress?: (event: ProgressEvent) => void,
          onError?: (event: ErrorEvent) => void
        ) => unknown;
      };
    };
    RGBELoader?: {
      prototype: {
        load: (
          url: string,
          onLoad?: (texture: unknown) => void,
          onProgress?: (event: ProgressEvent) => void,
          onError?: (event: ErrorEvent) => void
        ) => unknown;
      };
    };
  };
}

export default function HDRInterceptor() {
  useEffect(() => {
    console.log('🛡️ HDRInterceptor activated');

    // Store originals
    const originalFetch = window.fetch;
    const originalXHROpen = XMLHttpRequest.prototype.open;
    const originalErrorHandler = window.onerror;

    // 1. Block fetch requests
    window.fetch = async function(...args: Parameters<typeof fetch>): Promise<Response> {
      const [input] = args;
      let url = '';
      
      if (typeof input === 'string') {
        url = input;
      } else if (input instanceof Request) {
        url = input.url;
      }
      
      if (url.includes('potsdamer_platz') || url.includes('.hdr')) {
        console.log('🚫 Blocked HDR fetch:', url);
        // Return a successful but empty response to avoid errors
        return Promise.resolve(new Response('', {
          status: 200,
          headers: { 'Content-Type': 'image/vnd.radiance' }
        }));
      }
      
      return originalFetch.apply(window, args);
    };

    // 2. Block XMLHttpRequest
    XMLHttpRequest.prototype.open = function(
      method: string,
      url: string | URL,
      async = undefined,
      username?: string | null,
      password?: string | null
    ): void {
      const urlStr = typeof url === 'string' ? url : url.toString();
      
      if (urlStr.includes('potsdamer_platz') || urlStr.includes('.hdr')) {
        console.log('🚫 Blocked HDR XHR:', urlStr);
        
        // Override send method to prevent actual request
        this.send = function() {
          setTimeout(() => {
            try {
              // Create a synthetic load event
              const event = new ProgressEvent('load');
              if (typeof this.onload === 'function') {
                this.onload(event);
              }
            } catch {
              // Ignore errors
            }
          }, 0);
        };
        
        return;
      }
      
      // Call original with proper parameters
      return originalXHROpen.call(this, method, url, async, username, password);
    };

    // 3. Global error handler to suppress HDR errors
    window.onerror = function(
      message: string | Event,
      source?: string,
      lineno?: number,
      colno?: number,
      error?: Error
    ): boolean {
      const messageStr = typeof message === 'string' ? message : '';
      const errorMsg = error?.message || '';
      
      if (messageStr.includes('potsdamer_platz') || 
          messageStr.includes('.hdr') ||
          errorMsg.includes('potsdamer_platz') ||
          errorMsg.includes('.hdr')) {
        console.log('🔇 Suppressed HDR error');
        return true; // Prevent error from bubbling
      }
      
      if (originalErrorHandler) {
        if (typeof originalErrorHandler === 'function') {
          return originalErrorHandler.call(window, message, source, lineno, colno, error);
        }
      }
      return false;
    };

    // 4. Patch THREE.js loaders when they load
    const patchThreeLoaders = () => {
      const win = window as THREEWindow;
      if (!win.THREE) {
        setTimeout(patchThreeLoaders, 100);
        return;
      }

      console.log('🎯 Patching THREE.js loaders');
      
      // Patch TextureLoader
      if (win.THREE.TextureLoader) {
        const originalLoad = win.THREE.TextureLoader.prototype.load;
        win.THREE.TextureLoader.prototype.load = function(
          url: string,
          onLoad?: (texture: unknown) => void,
          onProgress?: (event: ProgressEvent) => void,
          onError?: (event: ErrorEvent) => void
        ) {
          if (url.includes('potsdamer_platz') || url.includes('.hdr')) {
            console.log('🎯 Blocked THREE TextureLoader:', url);
            
            // Try to create a dummy texture if possible
            if (win.THREE?.Texture && typeof onLoad === 'function') {
              const placeholder = new win.THREE.Texture();
              setTimeout(() => onLoad(placeholder), 0);
              return placeholder;
            }
            
            return undefined;
          }
          return originalLoad.call(this, url, onLoad, onProgress, onError);
        };
      }
      
      // Patch RGBELoader if it exists
      if (win.THREE.RGBELoader) {
        const originalRGBELoad = win.THREE.RGBELoader.prototype.load;
        win.THREE.RGBELoader.prototype.load = function(
          url: string,
          onLoad?: (texture: unknown) => void,
          onProgress?: (event: ProgressEvent) => void,
          onError?: (event: ErrorEvent) => void
        ) {
          if (url.includes('potsdamer_platz') || url.includes('.hdr')) {
            console.log('🎯 Blocked THREE RGBELoader:', url);
            
            // Try to create a dummy data texture
            if (win.THREE?.DataTexture && typeof onLoad === 'function') {
              const data = new Uint8Array([255, 255, 255, 255]);
              const placeholder = new win.THREE.DataTexture(data, 1, 1);
              setTimeout(() => onLoad(placeholder), 0);
              return placeholder;
            }
            
            return undefined;
          }
          return originalRGBELoad.call(this, url, onLoad, onProgress, onError);
        };
      }
    };
    
    // Try to patch THREE
    patchThreeLoaders();

    // Cleanup
    return () => {
      window.fetch = originalFetch;
      XMLHttpRequest.prototype.open = originalXHROpen;
      window.onerror = originalErrorHandler;
    };
  }, []);

  return null;
}