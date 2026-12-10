import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  parseTitles,
  isFramework,
  classify,
  validateAI,
  csvCell,
  exportCSV,
  benchmark,
} from '../src/core.ts';
test('deduplicate case-insensitively', () =>
  assert.deepEqual(parseTitles('SQL\nsql\nPython'), ['sql', 'Python']));
test('input limits', () => {
  assert.throws(() => parseTitles(''));
  assert.throws(() => parseTitles('a'.repeat(301)));
  assert.throws(() => parseTitles('a\nb', 1));
});
test('framework whitelist', () => {
  assert.equal(isFramework('blooms'), true);
  assert.equal(isFramework('__proto__'), false);
});
test('local classifications and abstention', () => {
  assert.equal(classify('SQL', 'standard', 0).fields[0], 'Data & Analytics');
  assert.equal(classify('Unknown topic', 'standard', 0).fields[0], 'Unclassified');
});
test('framework-specific fields', () => {
  assert.equal(classify('Build Python applications', 'blooms', 0).fields[0], 'Create');
  assert.equal(classify('Python fundamentals', 'competency', 0).fields[3], 'Foundation');
});
const valid = { id: 0, fields: ['a', 'b', 'c', 'd'], confidence: 'high' };
test('AI cannot overwrite source title or review', () => {
  const row = validateAI(
    [{ ...valid, title: 'wrong', review: 'approved' }],
    ['original'],
    'standard',
  )[0];
  assert.equal(row.title, 'original');
  assert.equal(row.review, 'pending');
});
test('reject malformed output, duplicate IDs and missing rows', () => {
  assert.throws(() => validateAI([{ ...valid, fields: ['a'] }], ['x'], 'standard'));
  assert.throws(() => validateAI([valid, valid], ['x', 'y'], 'standard'));
  assert.throws(() => validateAI([], ['x'], 'standard'));
});
test('spreadsheet formula defense', () => {
  assert.equal(csvCell('=1+1'), '"\'=1+1"');
  assert.equal(csvCell('a"b'), '"a""b"');
  assert.equal(csvCell('  @x'), '"\'  @x"');
});
test('export contains review and provenance', () =>
  assert.match(exportCSV([classify('SQL', 'standard', 0)]), /pending.*local/));
test('benchmark matches labeled references', () => {
  const b = benchmark();
  assert.equal(b.total, 18);
  assert.equal(b.correct, b.cases.filter((x) => x.actual === x.expected).length);
  assert.ok(b.accuracy < 1);
  console.log(
    'Reference benchmark: ' +
      b.correct +
      '/' +
      b.total +
      ' (' +
      Math.round(b.accuracy * 100) +
      '%)',
  );
});
