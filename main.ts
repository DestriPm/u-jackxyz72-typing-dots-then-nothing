import * as fs from 'fs';
import * as path from 'path';

const outputDir = '/output';
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir);
}

// Revised to be even more witty and precise about typing dots and then nothing.
const line = "... (typed the dots, stared into the void, and decided silence was superior)";
fs.writeFileSync(path.join(outputDir, 'entry.txt'), line, 'utf-8');