// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* The Problems model holds what the broker holds, explained by the SDK.
   Run: node --test js/problems-model.test.js */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

new Function(fs.readFileSync(path.join(__dirname, '../vendor/apk-contracts/apk-contracts.global.js'), 'utf8')
    + '\nglobalThis.APKContracts = APKContracts;')();
const C = globalThis.APKContracts;
const M = require('./problems-model.js');
const NOW = Date.UTC(2026, 10, 11, 14, 0, 0);

test('a raised problem is listed with the catalogue\'s words, a tombstone clears it', () => {
    const m = M.create(C);
    const a = C.problemRecord('os-shell', 'fetch_failed', { subject: '/api/os/jobs', app: 'jobs', now: NOW });
    assert.equal(m.ingest(a.topic, a.payload), true);
    const [row] = m.list(NOW + 1000);
    assert.equal(row.state, 'active');
    assert.equal(row.problem.code, 'fetch_failed');
    assert.ok(row.problem.title && row.problem.fix.length);
    assert.equal(m.ingest(a.topic, ''), true);
    assert.equal(m.size, 0);
});

test('stale sorts after active and can be hidden; sources are counted', () => {
    const m = M.create(C);
    const old = C.problemRecord('visa', 'timeout', { subject: 'HP 34401A', now: NOW - 3600e3 });
    const now = C.problemRecord('os-shell', 'save_failed', { now: NOW });
    m.ingest(old.topic, old.payload);
    m.ingest(now.topic, now.payload);
    const rows = m.list(NOW);
    assert.deepEqual(rows.map(r => r.state), ['active', 'stale']);
    assert.equal(m.list(NOW, { stale: false }).length, 1);
    assert.equal(m.list(NOW, { source: 'visa' })[0].record.code, 'timeout');
    assert.equal(m.list(NOW, { text: '34401' }).length, 1);
    assert.deepEqual(m.sources(), [{ source: 'os-shell', count: 1 }, { source: 'visa', count: 1 }]);
});

test('what is not a problem record is ignored, never thrown on', () => {
    const m = M.create(C);
    assert.equal(m.ingest('APK.audio/System/Log/visa/warn', '{}'), false);
    assert.equal(m.ingest('APK.audio/System/Problems/visa/x', 'not json'), false);
    assert.equal(m.size, 0);
});
