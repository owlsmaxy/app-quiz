import assert from 'node:assert/strict';
import test from 'node:test';
import '../form-utils.js';

const formUtils = globalThis.AtlasFormUtils;

test('Kenyan mobile numbers are validated and normalized without losing supported prefixes', () => {
  assert.equal(formUtils.normalizeKenyanPhone('0712 345 678'), '254712345678');
  assert.equal(formUtils.normalizeKenyanPhone('+254 112 345 678'), '254112345678');
  assert.equal(formUtils.normalizeKenyanPhone('0112345678'), '254112345678');
  assert.equal(formUtils.normalizeKenyanPhone('254712345678'), '254712345678');
  assert.equal(formUtils.normalizeKenyanPhone('0712 345 67'), null);
  assert.equal(formUtils.normalizeKenyanPhone('020 123 4567'), null);
  assert.equal(formUtils.normalizeKenyanPhone('0712abc345678'), null);
  assert.equal(formUtils.normalizeKenyanPhone('+254 (712) 345-678'), '254712345678');
});

test('Kenyan phone validation provides an actionable message for invalid values', () => {
  assert.deepEqual(formUtils.validateKenyanPhone('0712345678'), {
    valid: true,
    normalized: '254712345678',
    message: ''
  });
  assert.equal(formUtils.validateKenyanPhone('not a phone').valid, false);
  assert.match(formUtils.validateKenyanPhone('not a phone').message, /valid Kenyan mobile number/);
});

test('combobox filtering is case-insensitive, accent-insensitive, and preserves original options', () => {
  const options = [
    { id: 'm', name: 'Mathematics' },
    { id: 'cs', name: 'Computer Science' },
    { id: 'eng', name: 'Énglish' }
  ];
  assert.deepEqual(formUtils.filterComboboxOptions(options, 'math'), [options[0]]);
  assert.deepEqual(formUtils.filterComboboxOptions(options, 'ENGLISH'), [options[2]]);
  assert.deepEqual(formUtils.filterComboboxOptions(options, ''), options);
  assert.deepEqual(formUtils.filterComboboxOptions(options, 'biology'), []);
});
