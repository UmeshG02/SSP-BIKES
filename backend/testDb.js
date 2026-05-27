import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const raw = fs.readFileSync(path.join(__dirname, 'data', 'bikes.json'), 'utf-8');
const bikes = JSON.parse(raw);
const target = '0f914a79-62f6-4ca6-9349-47e8fda1bfd0';

console.log('Target ID in DB:', JSON.stringify(bikes[4]._id));
console.log('Target ID Const:', JSON.stringify(target));
console.log('Are they equal?', bikes[4]._id === target);
console.log('Length in DB:', bikes[4]._id.length, 'Length Const:', target.length);

// Let's do a character-by-character comparison
const dbId = bikes[4]._id;
for (let i = 0; i < Math.max(dbId.length, target.length); i++) {
  console.log(`Char ${i}: DB='${dbId[i]}' (${dbId.charCodeAt(i)}) | Const='${target[i]}' (${target.charCodeAt(i)})`);
}
process.exit(0);
