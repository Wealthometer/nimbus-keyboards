// /scripts/find-hdr-slice.js
import { existsSync, readdirSync, readFileSync } from 'fs';
import { join } from 'path';

// Search for Environment component usage
function findEnvironmentUsage() {
  const slicesDir = join(process.cwd(), 'slices');
  const results = [];
  
  if (!existsSync(slicesDir)) {
    console.log('❌ Slices directory not found');
    return results;
  }
  
  const sliceFolders = readdirSync(slicesDir);
  
  sliceFolders.forEach(folder => {
    const slicePath = join(slicesDir, folder, 'index.tsx');
    if (existsSync(slicePath)) {
      const content = readFileSync(slicePath, 'utf8');
      
      if (content.includes('Environment')) {
        results.push({
          slice: folder,
          file: slicePath,
          lines: content.split('\n')
            .map((line, index) => ({ line: line.trim(), index: index + 1 }))
            .filter(item => item.line.includes('Environment'))
        });
      }
    }
  });
  
  return results;
}

const found = findEnvironmentUsage();
if (found.length > 0) {
  console.log('🔍 Found Environment usage in slices:');
  found.forEach(result => {
    console.log(`\n📁 ${result.slice}:`);
    result.lines.forEach(item => {
      console.log(`   Line ${item.index}: ${item.line.substring(0, 80)}...`);
    });
  });
} else {
  console.log('✅ No Environment components found in slices');
}