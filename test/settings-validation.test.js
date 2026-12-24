const { test } = require('node:test');
const assert = require('node:assert/strict');
const { validateSettingsPatch } = require('../src/settings/validate');

test('only supported language names are accepted', () => {
  for (const language of ['constructor', '__proto__', ['en'], null, {}]) {
    assert.equal(validateSettingsPatch({ language }).ok, false);
  }
  assert.equal(validateSettingsPatch({ units: ['celsius'] }).ok, false);
});

test('accented settings work with either Unicode normalization form', () => {
  for (const form of ['NFC', 'NFD']) {
    assert.deepEqual(validateSettingsPatch({ language: ' FRANÇAIS '.normalize(form) }), {
      ok: true, value: { language: 'fr' },
    });
  }
});
