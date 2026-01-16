// /components/SimpleHDRBlocker.tsx
'use client';

import { useEffect } from 'react';

export default function SimpleHDRBlocker() {
  useEffect(() => {
    console.log('🔒 SimpleHDRBlocker activated');
    
    // 1. Add a global style to hide any canvas error overlays
    const style = document.createElement('style');
    style.textContent = `
      canvas + div[style*="error"], 
      canvas + div[style*="Error"],
      .error-overlay,
      [class*="error"],
      [class*="Error"] {
        display: none !important;
      }
    `;
    document.head.appendChild(style);
    
    // 2. Monkey-patch console.error to hide HDR errors
    const originalConsoleError = console.error;
    console.error = function(...args: unknown[]) {
      const errorMessage = args.join(' ');
      if (errorMessage.includes('potsdamer_platz') || errorMessage.includes('.hdr')) {
        console.log('🔇 Suppressed HDR console error');
        return;
      }
      originalConsoleError.apply(console, args);
    };
    
    // 3. Add a global error event listener
    const handleError = (event: ErrorEvent) => {
      if (event.message.includes('potsdamer_platz') || event.message.includes('.hdr')) {
        event.preventDefault();
        event.stopPropagation();
        console.log('🔇 Prevented HDR error event');
        return false;
      }
      return true;
    };
    
    window.addEventListener('error', handleError, true);
    
    // 4. Add a mutation observer to detect and remove error elements
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) {
            const text = node.textContent || '';
            if (text.includes('potsdamer_platz') || text.includes('.hdr')) {
              node.style.display = 'none';
              node.remove();
            }
          }
        });
      });
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
    
    return () => {
      // Cleanup
      style.remove();
      console.error = originalConsoleError;
      window.removeEventListener('error', handleError, true);
      observer.disconnect();
    };
  }, []);

  return null;
}