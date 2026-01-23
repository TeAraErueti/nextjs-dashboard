const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname);

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    // Skip node_modules and .next folders
    if (stat && stat.isDirectory()) {
      if (file === 'node_modules' || file === '.next' || file.startsWith('.')) return;
      results = results.concat(walk(filePath));
    } else if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
      results.push(filePath);
    }
  });
  return results;
}

const files = walk(projectRoot);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  const original = content;

  // Remove lines containing __IsExpected, __Check, or __Unused
  content = content
    .split('\n')
    .filter(line => !line.includes('__IsExpected') && !line.includes('__Check') && !line.includes('__Unused'))
    .join('\n');

  if (content !== original) {
    console.log(`Cleaned: ${file}`);
    fs.writeFileSync(file, content, 'utf8');
  }
});

