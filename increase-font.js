import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.jsx') || filePath.endsWith('.css') || filePath.endsWith('.js')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    // Replace largest to smallest to prevent cascading matches
    content = content.replace(/text-sm/g, 'text-base');
    content = content.replace(/text-\[13px\]/g, 'text-[15px]');
    content = content.replace(/text-\[12px\]/g, 'text-[14px]');
    content = content.replace(/text-\[11px\]/g, 'text-[13px]');
    content = content.replace(/text-\[10px\]/g, 'text-[12px]');
    content = content.replace(/text-\[9px\]/g, 'text-[11px]');

    if (content !== original) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Updated ' + filePath);
    }
  }
});
