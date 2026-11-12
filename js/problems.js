// Part of the APK.audio project — http://APK.audio — made by Anthony Kuzub
// MIT Licence. Free, for everyone, for ever. Full text in LICENSE at the root.
/* problems.js — the Problems softapp's page: subscribe once to
   APK.audio/System/Problems/# through the bench bus (APKSoftapp.bus →
   APKBus), hold what arrives in APKProblemsModel, draw one card per problem
   with the catalogue's words — what happened, why, the way back.

   HAZE UNTIL PROVEN (owner 2026-11-09). With no bus the list is not "no
   problems": it is hazed and says why. A record past its ttl is drawn hazed
   and labelled stale — its publisher may be gone — never as fixed. Clear is
   offered only on a stale one: it publishes the empty retained tombstone. */
(function () {
    'use strict';

    var C = window.APKContracts;
    var S = window.APKSoftapp;
    var $ = function (id) { return document.getElementById(id); };
    var listEl = $('list'), statusEl = $('status'), sourceEl = $('source'), matchEl = $('match'), staleEl = $('show-stale');
    var link = null;
    var model = null;

    function esc(s) {
        return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function ago(iso, now) {
        var s = Math.max(0, Math.round((now - Date.parse(iso)) / 1000));
        if (s < 60) return s + ' s ago';
        if (s < 3600) return Math.round(s / 60) + ' min ago';
        if (s < 86400) return Math.round(s / 3600) + ' h ago';
        return Math.round(s / 86400) + ' d ago';
    }

    function card(e, now) {
        var p = e.problem, r = e.record;
        var steps = (p.fix || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
        return '<article class="problem ' + e.state + '" data-problem="' + esc(p.code) + '" data-apk-state="' + (e.state === 'active' ? 'error' : 'stale') + '">'
            + '<header><strong>' + esc(p.title) + (p.subject ? ' — ' + esc(p.subject) : '') + '</strong>'
            + '<code>' + esc(p.code) + '</code></header>'
            + '<div class="meta">' + esc(r.source) + (r.app ? ' · ' + esc(r.app) : '') + ' · ' + esc(p.area)
            + ' · raised ' + esc(ago(r.raised_at, now)) + (r.count > 1 ? ' · ' + r.count + '×, last ' + esc(ago(r.last_at, now)) : '')
            + (e.state === 'stale' ? ' · <b>stale</b> — nobody has raised it since; its sender may be gone' : '') + '</div>'
            + (p.detail ? '<div class="detail">' + esc(p.detail) + '</div>' : '')
            + (p.cause ? '<div class="cause">' + esc(p.cause) + '</div>' : '')
            + (steps ? '<ol class="fix">' + steps + '</ol>' : '')
            + (e.state === 'stale' ? '<button type="button" class="clear" data-topic="' + esc(e.topic) + '">Clear</button>' : '')
            + '</article>';
    }

    function render() {
        if (!model) return;
        var now = Date.now();
        var rows = model.list(now, { source: sourceEl.value, text: matchEl.value, stale: staleEl.checked });
        var active = rows.filter(function (e) { return e.state === 'active'; }).length;
        var seen = sourceEl.value;
        sourceEl.innerHTML = '<option value="">Every source</option>' + model.sources().map(function (s) {
            return '<option value="' + esc(s.source) + '"' + (s.source === seen ? ' selected' : '') + '>' + esc(s.source) + ' (' + s.count + ')</option>';
        }).join('');
        document.body.classList.toggle('apk-hazed', !(link && link.connected));
        statusEl.textContent = !(link && link.connected) ? 'NO BUS — not proven'
            : active + ' active · ' + (rows.length - active) + ' stale';
        listEl.innerHTML = rows.length ? rows.map(function (e) { return card(e, now); }).join('')
            : '<div class="empty">' + (link && link.connected ? 'Nothing is wrong that anything has reported.' : 'Waiting for the bus…') + '</div>';
    }

    listEl.addEventListener('click', function (ev) {
        var b = ev.target.closest && ev.target.closest('button.clear');
        if (!b || !link) return;
        link.publish(b.getAttribute('data-topic'), '', { retain: true });
    });
    [sourceEl, matchEl, staleEl].forEach(function (el) { el.addEventListener('input', render); });

    function start() {
        if (!C || typeof C.problemsWildcard !== 'function') {
            if (S) S.showProblem('sdk_missing', { into: listEl, detail: 'apk-contracts.global.js has no report.ts (re-vendor it)' });
            return;
        }
        model = window.APKProblemsModel.create(C);
        render();
        if (!S || typeof S.bus !== 'function') { render(); return; }
        S.bus({ clientId: 'problems-' + Math.random().toString(16).slice(2) }).then(function (l) {
            if (!l) {
                S.showProblem(window.APKBus ? 'broker_unreachable' : 'bus_missing', { into: listEl, onRetry: function () { location.reload(); } });
                document.body.classList.add('apk-hazed');
                statusEl.textContent = 'NO BUS — not proven';
                return;
            }
            link = l;
            link.on('connect', render).on('close', render);
            link.subscribe(C.problemsWildcard(), function (topic, text) {
                if (model.ingest(topic, text)) render();
            });
            render();
        });
        /* Trust decays on screen even when the bus is quiet. */
        setInterval(render, 15000);
    }

    if (S && typeof S.describe === 'function') {
        S.describe({
            name: 'Problems',
            does: 'Every problem anything on the bench has reported and not cleared, in the catalogue\'s words: what happened, why, and the way back.',
            inputs: [{ name: 'Open problems', from: 'every app, plugin and the shell (contracts report.ts problemRecord)', kind: 'bus', topic: 'APK.audio/System/Problems/#' }],
            outputs: [{ name: 'Clear a stale problem', to: 'the problem\'s own topic (empty retained publish)', kind: 'bus', topic: 'APK.audio/System/Problems/{source}/{key}' }],
            controls: [{ name: 'Source', how: 'show one sender' }, { name: 'Find', how: 'match title, code, subject, detail' }, { name: 'Stale', how: 'also show records past their ttl' }, { name: 'Clear', how: 'on a stale card: drop it from the broker' }],
            problems: ['bus_missing', 'broker_unreachable', 'sdk_missing']
        });
    }
    start();
})();
