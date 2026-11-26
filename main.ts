const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = "When Dad coughs through the voicemail before saying your name, save it; one day you'll play that cough in an empty kitchen and answer 'I'm here' before you remember.";

try {
  const destination = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(destination, { recursive: true });
  // Preserve the exact UTF-8 entry bytes: no newline, timestamp, or decoration.
  writeFileSync(join(destination, 'entry.txt'), entry, 'utf8');
} catch (error) {
  console.error('Failed to create entry.txt in the requested output directory:', error);
  process.exitCode = 1;
}
