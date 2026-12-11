import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { validateQuestion } = require('../question-content.js');

function parseCsvLine(line) {
  const cells = [];
  let cell = '';
  let quoted = false;
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index];
    if (character === '"' && quoted && line[index + 1] === '"') {
      cell += '"';
      index += 1;
    } else if (character === '"') {
      quoted = !quoted;
    } else if (character === ',' && !quoted) {
      cells.push(cell);
      cell = '';
    } else {
      cell += character;
    }
  }
  if (quoted) throw new Error('CSV contains an unclosed quoted field.');
  cells.push(cell);
  return cells;
}

function parseCsv(source) {
  const lines = source.split(/\r?\n/).filter(line => line.trim());
  if (!lines.length) return [];
  const headers = parseCsvLine(lines.shift()).map(header => header.trim());
  if (new Set(headers).size !== headers.length || headers.some(header => !header)) {
    throw new Error('CSV headers must be present and unique.');
  }
  return lines.map((line, index) => {
    const cells = parseCsvLine(line);
    if (cells.length !== headers.length) throw new Error(`CSV row ${index + 2} has ${cells.length} cells; expected ${headers.length}.`);
    const row = Object.fromEntries(headers.map((header, cellIndex) => [header, cells[cellIndex].trim()]));
    for (const key of ['options', 'tags']) {
      if (row[key]) {
        try {
          row[key] = JSON.parse(row[key]);
        } catch {
          row[key] = row[key].split('|').map(value => value.trim()).filter(Boolean);
        }
      } else if (key === 'options') {
        row[key] = [];
      } else {
        row[key] = [];
      }
    }
    row.answerIndex = Number(row.answerIndex);
    if (row.reviewed === 'true') row.reviewed = true;
    else if (row.reviewed === 'false') row.reviewed = false;
    return row;
  });
}

function validateRows(rows) {
  const errors = [];
  const ids = new Set();
  rows.forEach((row, index) => {
    const result = validateQuestion(row);
    if (!result.valid) errors.push(`Row ${index + 1}: ${result.error}`);
    if (typeof row?.id === 'string') {
      if (ids.has(row.id)) errors.push(`Row ${index + 1}: duplicate question ID "${row.id}".`);
      ids.add(row.id);
    }
  });
  return { valid: errors.length === 0, errors, questions: rows };
}

async function importFile(inputPath, outputPath) {
  const source = await readFile(inputPath, 'utf8');
  const rows = path.extname(inputPath).toLowerCase() === '.csv'
    ? parseCsv(source)
    : JSON.parse(source);
  if (!Array.isArray(rows)) throw new TypeError('Question JSON must contain an array.');
  const result = validateRows(rows);
  if (!result.valid) return result;
  if (outputPath) await writeFile(outputPath, `${JSON.stringify(result.questions, null, 2)}\n`, 'utf8');
  return result;
}

async function runCli(args) {
  const [inputPath, outputPath] = args;
  if (!inputPath) {
    console.error('Usage: node scripts/import-questions.mjs <input.csv|input.json> [output.json]');
    process.exitCode = 2;
    return;
  }
  try {
    const result = await importFile(inputPath, outputPath);
    if (!result.valid) {
      result.errors.forEach(error => console.error(error));
      process.exitCode = 1;
      return;
    }
    console.log(`Validated ${result.questions.length} questions${outputPath ? `; wrote ${outputPath}` : ''}.`);
  } catch (error) {
    console.error(error.message || 'Question import failed.');
    process.exitCode = 1;
  }
}

export { importFile, parseCsv, validateRows };

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await runCli(process.argv.slice(2));
}
