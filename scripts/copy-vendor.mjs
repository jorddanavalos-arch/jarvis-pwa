import { copyFile, mkdir } from 'node:fs/promises';

await mkdir('./assets', { recursive: true });
await copyFile('./node_modules/@keep-lts/xlsx/dist/xlsx.full.min.js', './assets/xlsx.full.min.js');
await copyFile('./node_modules/@keep-lts/xlsx/LICENSE', './assets/xlsx.LICENSE.txt');
await copyFile('./node_modules/@keep-lts/xlsx/NOTICE', './assets/xlsx.NOTICE.txt');
