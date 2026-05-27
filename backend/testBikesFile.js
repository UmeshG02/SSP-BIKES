import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, 'data', 'bikes.json');

const raw = fs.readFileSync(filePath, 'utf-8');
const bikes = JSON.parse(raw);
console.log('📂 File Path:', filePath);
console.log('📊 Total in file:', bikes.length);
bikes.forEach((b, i) => {
  console.log(`[${i}] Name: "${b.name}" | ID: "${b._id}"`);
});
process.exit(0);
