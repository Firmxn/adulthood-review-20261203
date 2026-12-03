import * as fs from 'node:fs';

const entry =
  'One star: promised freedom and late nights, actually delivers mystery knee pain, endless dishes, and paying $80 just to leave the house.';

fs.mkdirSync('/output', { recursive: true });
fs.writeFileSync('/output/entry.txt', entry, 'utf8');
