// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* problems-model.js — what the Problems softapp knows, with no DOM: every
   retained ProblemRecord the broker holds on APK.audio/System/Problems/#,
   keyed by topic, read and explained ONLY through the SDK
   (window.APKContracts: parseReportTopic, parseProblemRecord, problemState,
   explainRecord — contracts/src/report.ts). An empty retained payload is the
   tombstone that clears one. Nothing here knows a source, a code or a fix of
   its own: a new plugin that reports through the SDK appears here unchanged.

   window.APKProblemsModel.create(C) → { ingest(topic, payload), list(now, filter),
                                         sources(), size, clear() } */
(function (root) {
    'use strict';

    var LEVEL_ORDER = { active: 0, stale: 1 };

    function create(C) {
        if (!C || typeof C.parseProblemRecord !== 'function') throw new Error('APKContracts with report.ts is required');
        var byTopic = new Map();

        /* true when what is held changed. */
        function ingest(topic, payload) {
            var t = C.parseReportTopic(topic);
            if (!t || t.family !== 'problems') return false;
            var text = typeof payload === 'string' ? payload : (payload == null ? '' : String(payload));
            var rec = C.parseProblemRecord(text);
            if (!rec) return byTopic.delete(topic);
            byTopic.set(topic, rec);
            return true;
        }

        /* Every held problem, explained and judged at `now`: active first,
           then most recently raised. `filter` = { source, text, stale }. */
        function list(now, filter) {
            filter = filter || {};
            var at = now == null ? Date.now() : now;
            var needle = (filter.text || '').toLowerCase();
            var out = [];
            byTopic.forEach(function (rec, topic) {
                if (filter.source && rec.source !== filter.source) return;
                var state = C.problemState(rec, at);
                if (state === 'stale' && filter.stale === false) return;
                var p = C.explainRecord(rec);
                if (needle) {
                    var hay = [p.title, p.code, p.subject, p.detail, rec.source, rec.app].join(' ').toLowerCase();
                    if (hay.indexOf(needle) < 0) return;
                }
                out.push({ topic: topic, record: rec, problem: p, state: state });
            });
            out.sort(function (a, b) {
                return (LEVEL_ORDER[a.state] - LEVEL_ORDER[b.state])
                    || (Date.parse(b.record.last_at) - Date.parse(a.record.last_at));
            });
            return out;
        }

        function sources() {
            var s = {};
            byTopic.forEach(function (rec) { s[rec.source] = (s[rec.source] || 0) + 1; });
            return Object.keys(s).sort().map(function (k) { return { source: k, count: s[k] }; });
        }

        return {
            ingest: ingest,
            list: list,
            sources: sources,
            get size() { return byTopic.size; },
            clear: function () { byTopic.clear(); }
        };
    }

    root.APKProblemsModel = { create: create };
    if (typeof module !== 'undefined' && module.exports) module.exports = root.APKProblemsModel;
})(typeof globalThis !== 'undefined' ? globalThis : this);
