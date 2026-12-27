import * as fs from 'fs';
import * as path from 'path';

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

// Revised to be more "typing dots" oriented and definitely a one-liner.
const line = "dots.";
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf-8');