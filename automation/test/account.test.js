// Tests for "each planner account on any device" in automation/LastManOut.gs: the account's locked copy of the key
// (wrap) and the shared planner settings (plan: Last Man Out rota and staff list). Fake names and emails only.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { createGas } = require("./gas-mock");

const KEY = "kunci-ujian-0123456789abcdef0123456789";
const WEBAPP = "https://script.google.com/macros/s/AKfycbTestDeployment_0123456789/exec";
const WRAP = { v: 1, iv: "AAAAAAAAAAAAAAAA", ct: "c2FsaW5hbi1iZXJrdW5jaS11amlhbi0wMTIzNDU2Nzg5YWJjZGVm" };
const T0 = Date.parse("2026-12-07T09:00:00+08:00");

function setup(props) {
  return createGas({ rows: [], now: "2026-12-07T09:00:00+08:00", props: Object.assign({ TASK_KEY: KEY, WEBAPP_URL: WEBAPP }, props || {}) });
}
function post(gas, body) {
  const out = gas.ctx.doPost({ postData: { contents: JSON.stringify(body) } });
  return JSON.parse(out.getContent());
}
const sync = (gas, extra) => post(gas, Object.assign({ app: "jppp-tasks", v: 2, key: KEY, user: "hafizi", since: 0, tasks: [], gone: [] }, extra || {}));
const getWrap = (gas, user) => post(gas, { app: "jppp-tasks", op: "wrap-get", user });
function doc(n, extra) {
  const contacts = [];
  for (let i = 0; i < n; i++) contacts.push({ id: "c" + i, name: "Pensyarah Ujian " + i + " binti Ä’bdul", email: "ujian" + i + "@example.com", phone: "6012000" + String(i).padStart(4, "0"), role: "Pensyarah", prog: "AA101", rota: true });
  return Object.assign({ rota: { v: 2, mode: "day", start: "2026-12-07", entries: [{ id: "lmo-2026-12-07", start: "2026-12-07", end: "2026-12-07", cid: "c0", code: "KodGiliran_0000000001", sent: { email: 0, cal: 0, wa: 0 }, days: {} }] }, contacts }, extra || {});
}

/* ---------------- The account's locked copy of the key ---------------- */

test("wrap-get: nothing stored yet gives null; no key in the Sheet, bad user and wrong app are refused", () => {
  const gas = setup();
  assert.deepEqual(getWrap(gas, "iffah"), { ok: true, app: "jppp-tasks", op: "wrap-get", wrap: null });
  assert.deepEqual(getWrap(gas, "Iffah Syafiqah"), { ok: false, error: "bad-request" });
  assert.deepEqual(post(gas, { app: "lain", op: "wrap-get", user: "iffah" }), { ok: false, error: "bad-request" });
  assert.deepEqual(getWrap(setup({ TASK_KEY: "" }), "iffah"), { ok: false, error: "no-key" });
  assert.equal(gas.rec.propWrites.length, 0, "a read writes nothing");
});

test("a sync with the key stores the account's copy; wrap-get then returns it, and only that account's", () => {
  const gas = setup();
  const res = sync(gas, { user: "iffah", wrap: WRAP });
  assert.equal(res.ok, true);
  assert.equal(res.wrapped, true);
  assert.deepEqual(getWrap(gas, "iffah").wrap, WRAP);
  assert.equal(getWrap(gas, "hafizi").wrap, null, "another account has no copy");
  assert.equal(gas.rec.emails.length, 0);
});

test("a copy is never stored without the right key, without a user, or in a bad shape", () => {
  const gas = setup();
  assert.deepEqual(sync(gas, { key: "salah", user: "iffah", wrap: WRAP }), { ok: false, error: "key" });
  assert.equal(sync(gas, { user: "", wrap: WRAP }).wrapped, undefined);
  [{ v: 2, iv: WRAP.iv, ct: WRAP.ct }, { v: 1, iv: "pendek", ct: WRAP.ct }, { v: 1, iv: WRAP.iv, ct: "<script>" }, "teks", null]
    .forEach((w) => assert.equal(sync(gas, { user: "iffah", wrap: w }).wrapped, undefined));
  assert.equal(getWrap(gas, "iffah").wrap, null);
  // Extra fields are dropped
  sync(gas, { user: "iffah", wrap: Object.assign({ pass: "rahsia" }, WRAP) });
  assert.equal(gas.store.WRAP_iffah, JSON.stringify(WRAP));
});

test("Kunci planner > TIDAK (new key) removes every account's copy; YA (same key) keeps them", () => {
  const keep = createGas({ rows: [], alertButton: "YES", props: { TASK_KEY: KEY, WEBAPP_URL: WEBAPP } });
  sync(keep, { user: "iffah", wrap: WRAP });
  keep.ctx.taskKeyMenu();
  assert.deepEqual(getWrap(keep, "iffah").wrap, WRAP);
  const fresh = createGas({ rows: [], alertButton: "NO", props: { TASK_KEY: KEY, WEBAPP_URL: WEBAPP } });
  sync(fresh, { user: "iffah", wrap: WRAP });
  sync(fresh, { user: "hafizi", wrap: WRAP });
  fresh.ctx.taskKeyMenu();
  assert.notEqual(fresh.store.TASK_KEY, KEY);
  assert.equal(getWrap(fresh, "iffah").wrap, null);
  assert.equal(getWrap(fresh, "hafizi").wrap, null);
});

/* ---------------- Shared planner settings: rota and staff list ---------------- */

test("plan: none yet gives planAt 0; the first one is kept and the other accounts receive it", () => {
  const gas = setup();
  const r0 = sync(gas, { planAt: 0 });
  assert.equal(r0.planAt, 0);
  assert.equal(r0.plan, undefined);
  const d = doc(3);
  const r1 = sync(gas, { user: "hafizi", planAt: 0, plan: { at: T0, doc: d } });
  assert.equal(r1.planAt, T0);
  assert.equal(r1.plan, undefined, "the sender has it already");
  const r2 = sync(gas, { user: "iffah", planAt: 0 });
  assert.equal(r2.planAt, T0);
  assert.deepEqual(r2.plan, { at: T0, by: "hafizi", doc: d });
  const r3 = sync(gas, { user: "iffah", planAt: T0 });
  assert.equal(r3.plan, undefined, "up to date: no document");
  assert.equal(r3.planAt, T0);
});

test("plan: the newest change wins; an older one is ignored and the newer one comes back", () => {
  const gas = setup();
  sync(gas, { user: "hafizi", plan: { at: T0 + 5000, doc: doc(2) } });
  const old = sync(gas, { user: "iffah", planAt: T0, plan: { at: T0 + 1000, doc: doc(1) } });
  assert.equal(old.planAt, T0 + 5000);
  assert.equal(old.plan.doc.contacts.length, 2, "the Sheet kept the newer one and sent it back");
  const newer = sync(gas, { user: "iffah", planAt: T0 + 5000, plan: { at: T0 + 9000, doc: doc(4) } });
  assert.equal(newer.planAt, T0 + 9000);
  assert.equal(sync(gas, { user: "afiqah" }).plan.doc.contacts.length, 4);
  assert.equal(sync(gas, { user: "afiqah" }).plan.by, "iffah");
});

test("plan: a large staff list with non-ASCII names is kept in pieces under 9 KB and comes back exactly", () => {
  const gas = setup();
  const d = doc(160);
  sync(gas, { plan: { at: T0, doc: d } });
  const meta = JSON.parse(gas.store.PLAN_META);
  assert.ok(meta.n > 1, "more than one piece");
  for (let i = 0; i < meta.n; i++) {
    assert.ok(Buffer.byteLength(gas.store["PLAN_" + i], "utf8") <= 8192, "piece " + i + " under 8 KB");
    assert.match(gas.store["PLAN_" + i], /^[\x00-\x7e]*$/, "ASCII only");
  }
  assert.deepEqual(sync(gas, { user: "iffah" }).plan.doc, d);
  // A smaller one later: the extra pieces are removed
  sync(gas, { plan: { at: T0 + 1, doc: doc(1) } });
  assert.equal(JSON.parse(gas.store.PLAN_META).n, 1);
  assert.equal(gas.store.PLAN_1, undefined);
  assert.equal(sync(gas, { user: "iffah" }).plan.doc.contacts.length, 1);
});

test("plan: bad shapes and oversize documents are ignored; the tasks still sync", () => {
  const gas = setup();
  [{ at: T0, doc: { rota: [], contacts: [] } }, { at: T0, doc: { rota: {}, contacts: "x" } }, { at: 5, doc: doc(1) }, { at: T0 }, "x"]
    .forEach((p) => {
      const r = sync(gas, { plan: p });
      assert.equal(r.ok, true);
      assert.equal(r.planAt, 0);
    });
  const big = doc(1);
  big.contacts[0].name = "x".repeat(210000);
  const r = sync(gas, { plan: { at: T0, doc: big } });
  assert.equal(r.ok, true);
  assert.equal(r.planAt, 0, "too large: not kept");
  assert.equal(gas.store.PLAN_META, undefined);
});

test("plan and copies need the key: a wrong key changes nothing", () => {
  const gas = setup();
  assert.deepEqual(sync(gas, { key: "salah", plan: { at: T0, doc: doc(1) } }), { ok: false, error: "key" });
  assert.equal(gas.store.PLAN_META, undefined);
});
