import * as fs from 'fs';
import * as path from 'path';

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

// Revised to be more "typing dots" oriented and definitely a one-liner with witty flavor.
const line = "... (realized I had nothing to say after all)";
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf-8');