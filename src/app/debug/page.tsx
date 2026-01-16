// /app/debug/page.tsx (temporary)
'use client';

import { useEffect } from 'react';
import { createClient } from '@/prismicio';

export default function DebugPage() {
  useEffect(() => {
    const checkPrismic = async () => {
      const client = createClient();
      const page = await client.getSingle("homepage");
      
      console.log('=== PRISMIC PAGE DATA ===');
      console.log(JSON.stringify(page.data, null, 2));
      
      // Check each slice
      page.data.slices?.forEach((slice, i) => {
        console.log(`\n=== Slice ${i}: ${slice.slice_type} ===`);
        console.log(JSON.stringify(slice, null, 2));
      });
    };
    
    checkPrismic();
  }, []);

  return <div>Check console for debug info</div>;
}