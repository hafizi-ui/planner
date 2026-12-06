// Tests for Modul 1 in automation/LastManOut.gs: meeting tasks from the planner, the PIC's Siap link,
// the reminder one day before the due date and the alert to the Ketua Jabatan. Fake names and emails only.
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { createGas } = require("./gas-mock");

const HEADER = "ID,Mula,Tamat,Masa mula,Masa tamat,Nama,Emel,No WhatsApp,Jawatan,Program,Cuti,Emel dihantar,Kalendar dihantar,WhatsApp dihantar,Had pengesahan,Kod pengesahan,Emel KJ,Hari tiada tugas".split(",");
const KEY = "kunci-ujian-0123456789abcdef0123456789";
const WEBAPP = "https://script.google.com/macros/s/AKfycbTestDeployment_0123456789/exec";
const ADMIN = "pentadbir@example.com", SU = "setiausaha.ujian@example.com", KJ = "kj.ujian@example.com";
const at = (s) => Date.parse(s + "+08:00");
const CODE_A = "KodTugasA_000000000001", CODE_B = "KodTugasB_000000000002", CODE_C = "KodTugasC_000000000003";

function setup(o) {
  o = o || {};
  return createGas(Object.assign({
    rows: [HEADER], user: ADMIN, now: "2026-12-07T09:00:00+08:00",
    props: Object.assign({ TASK_KEY: KEY, WEBAPP_URL: WEBAPP, SU_EMAIL: SU, KJ_EMAIL: KJ }, o.props || {})
  }, o.gas || {}, { props: Object.assign({ TASK_KEY: KEY, WEBAPP_URL: WEBAPP, SU_EMAIL: SU, KJ_EMAIL: KJ }, o.props || {}) }));
}
function task(o) {
  return Object.assign({ id: "tA", code: CODE_A, text: "Sediakan laporan audit MQS", who: "Pensyarah Ujian 1", email: "ujian1@example.com",
    date: "2026-12-09", src: "Mesyuarat Jabatan Bil. 5/2026", grp: "", notified: at("2026-12-07T10:00:00"), linked: at("2026-12-07T10:00:00"), done: false }, o || {});
}
function post(gas, body) {
  const out = gas.ctx.doPost({ postData: { contents: typeof body === "string" ? body : JSON.stringify(body) } });
  assert.equal(out.getMimeType(), "application/json");
  return JSON.parse(out.getContent());
}
const sync = (gas, tasks, gone) => post(gas, { app: "jppp-tasks", v: 1, key: KEY, tasks: tasks || [], gone: gone || [] });
const table = (gas) => gas.sheetData("Tugasan");
function rowOf(gas, id) {
  const t = table(gas), head = t[0], r = t.find((x) => x[0] === id);
  if (!r) return null;
  const o = {};
  head.forEach((h, i) => { o[h] = r[i] || ""; });
  return o;
}
const page = (gas, q) => gas.ctx.doGet({ parameter: q }).getContent();
const taskMails = (gas, re) => gas.rec.emails.filter((m) => re.test(m.subject));

/* ---------------- Sync (planner -> Sheet) ---------------- */

test("sync needs the key: none set, wrong key, wrong app, broken JSON; nothing is created", () => {
  const gas = setup({ props: { TASK_KEY: "" } });
  assert.deepEqual(post(gas, { app: "jppp-tasks", key: KEY, tasks: [task()] }), { ok: false, error: "no-key" });
  const g2 = setup();
  assert.deepEqual(post(g2, { app: "jppp-tasks", key: "salah", tasks: [task()] }), { ok: false, error: "key" });
  assert.deepEqual(post(g2, { app: "lain", key: KEY, tasks: [task()] }), { ok: false, error: "bad-request" });
  assert.deepEqual(post(g2, "{tidak sah"), { ok: false, error: "bad-request" });
  assert.equal(g2.sheetData("Tugasan"), null, "no tab created");
  assert.equal(g2.rec.emails.length, 0);
});

test("first sync creates the Tugasan tab and writes each valid task as plain text", () => {
  const gas = setup();
  const res = sync(gas, [
    task(),
    task({ id: "tB", code: CODE_B, text: "=HYPERLINK(\"http://contoh\")", who: "Pensyarah Ujian 2", email: "bukan-emel", date: "" }),
    task({ id: "x y", code: CODE_C }),                 // bad id
    task({ id: "tD", code: "pendek" }),                // bad code
    task({ id: "tE", code: CODE_C, text: "   " })       // no text
  ]);
  assert.equal(res.ok, true);
  assert.deepEqual(Object.keys(res.tasks).sort(), ["tA", "tB"]);
  assert.deepEqual(res.tasks.tA, { st: "open" });
  const t = table(gas);
  assert.deepEqual(t[0], ["ID", "Tugasan", "PIC", "Emel PIC", "Tarikh akhir", "Mesyuarat", "Dimaklumkan", "Pautan dihantar", "Status", "Siap pada",
    "Catatan PIC", "Peringatan", "Amaran KJ", "Susulan KJ", "Kumpulan", "Kod", "Dikemas kini", "Oleh", "Dipadam", "Versi", "Segerak", "Data planner"]);
  assert.equal(t.length, 3);
  const a = rowOf(gas, "tA");
  assert.equal(a["Status"], "Belum siap");
  assert.equal(a["Dimaklumkan"], "2026-12-07 10:00");
  assert.equal(a["Pautan dihantar"], "2026-12-07 10:00");
  assert.equal(a["Kod"], CODE_A);
  assert.equal(a["Dikemas kini"], "2026-12-07 09:00");
  const b = rowOf(gas, "tB");
  assert.equal(b["Tugasan"], "=HYPERLINK(\"http://contoh\")", "kept as text");
  assert.equal(b["Emel PIC"], "", "invalid email dropped");
  assert.equal(gas.rec.formulas.length, 0, "nothing was written that Sheets would read as a formula");
  assert.ok(gas.rec.blocks.every((x) => x.format === "@"), "written as plain text");
  assert.deepEqual(gas.rec.inserted, ["Tugasan"]);
  assert.equal(gas.rec.locks, 0, "lock released");
});

test("re-sync: the planner's changes win; done/undone by the SU; deleted tasks are cancelled; unchanged rows keep their stamp", () => {
  const gas = setup();
  sync(gas, [task(), task({ id: "tB", code: CODE_B, who: "Pensyarah Ujian 2", email: "ujian2@example.com" })]);
  gas.setNow("2026-12-07T11:30:00+08:00");
  const blocks = gas.rec.blocks.length;
  sync(gas, [task(), task({ id: "tB", code: CODE_B, who: "Pensyarah Ujian 2", email: "ujian2@example.com" })]);
  assert.equal(gas.rec.blocks.length, blocks, "nothing changed: nothing written");
  let res = sync(gas, [task({ text: "Sediakan laporan audit MQS (versi akhir)", date: "2026-12-10" }), task({ id: "tB", code: CODE_B, done: true })]);
  assert.deepEqual(res.tasks.tB, { st: "su" });
  assert.equal(rowOf(gas, "tA")["Tugasan"], "Sediakan laporan audit MQS (versi akhir)");
  assert.equal(rowOf(gas, "tA")["Tarikh akhir"], "2026-12-10");
  assert.equal(rowOf(gas, "tA")["Dikemas kini"], "2026-12-07 11:30");
  assert.equal(rowOf(gas, "tB")["Status"], "Siap (SU)");
  assert.equal(rowOf(gas, "tB")["Siap pada"], "2026-12-07 11:30");
  res = sync(gas, [task({ id: "tB", code: CODE_B, done: false })]);
  assert.deepEqual(res.tasks.tB, { st: "open" });
  assert.equal(rowOf(gas, "tB")["Siap pada"], "");
  res = sync(gas, [], ["tA", "tiada"]);
  assert.deepEqual(res.tasks, {});
  assert.equal(rowOf(gas, "tA")["Status"], "Dibatalkan");
  // a finished task removed from the planner keeps its record
  sync(gas, [task({ id: "tB", code: CODE_B, done: true })]);
  sync(gas, [], ["tB"]);
  assert.equal(rowOf(gas, "tB")["Status"], "Siap (SU)");
  // a task sent again after it was deleted comes back
  sync(gas, [task()]);
  assert.equal(rowOf(gas, "tA")["Status"], "Belum siap");
});

test("columns are found by header; the SU's own columns and rows are kept", () => {
  const gas = setup();
  sync(gas, [task()]);
  const t = table(gas);
  // the SU moves Status first and adds a column of her own
  const head = t[0], st = head.indexOf("Status");
  const reorder = (r) => [r[st]].concat(r.filter((_, i) => i !== st)).concat([r === head ? "Nota SU" : "semak semula"]);
  const moved = t.map(reorder);
  t.length = 0; moved.forEach((r) => t.push(r));
  t.push(["", "", "baris kosong"]);
  sync(gas, [task({ done: true })]);
  const t2 = table(gas);
  assert.equal(t2[0][0], "Status");
  assert.equal(t2[1][0], "Siap (SU)");
  assert.equal(t2[1][t2[0].indexOf("Nota SU")], "semak semula");
  assert.equal(t2[2][2], "baris kosong");
});

/* ---------------- The PIC's page and Siap ---------------- */

test("the Siap page: valid link shows the task and a form; wrong code or id shows nothing about the task", () => {
  const gas = setup();
  sync(gas, [task()]);
  const written = gas.rec.blocks.length;
  const ok = page(gas, { task: "tA", k: CODE_A });
  assert.match(ok, /Sediakan laporan audit MQS/);
  assert.match(ok, /Pensyarah Ujian 1/);
  assert.match(ok, /Rabu, 9 Disember 2026/);
  assert.match(ok, /<textarea id="n"/);
  assert.match(ok, /confirmTask\("tA","KodTugasA_000000000001",v\)/);
  for (const q of [{ task: "tA", k: CODE_B }, { task: "tZ", k: CODE_A }, { task: "tA" }, { task: "tA", k: "<script>" }]) {
    const bad = page(gas, q);
    assert.match(bad, /Pautan ini tidak sah/);
    assert.doesNotMatch(bad, /Pensyarah Ujian 1|Sediakan laporan/);
  }
  assert.equal(gas.rec.blocks.length, written, "opening a link writes nothing");
  // ?t= (Last Man Out) still goes to the Last Man Out page
  assert.match(page(gas, { t: "lmo-1", k: CODE_A }), /Last Man Out/);
});

test("Siap with a remark: recorded, SU emailed with the remark (reply goes to the PIC), the planner learns it", () => {
  const gas = setup();
  sync(gas, [task()]);
  gas.setNow("2026-12-08T15:20:00+08:00");
  assert.equal(gas.ctx.confirmTask("tA", CODE_A, "  ok ").ok, false, "too short");
  assert.equal(gas.ctx.confirmTask("tA", CODE_B, "Laporan dihantar").ok, false, "wrong code");
  const r = gas.ctx.confirmTask("tA", CODE_A, "Laporan dihantar kepada KP pada 8/12.\nFail dalam Drive jabatan.");
  assert.equal(r.ok, true);
  assert.equal(r.text, "✓ Terima kasih, Pensyarah Ujian 1. Tugasan direkod siap pada 15:20. Catatan anda telah dihantar kepada Setiausaha Jabatan.");
  const a = rowOf(gas, "tA");
  assert.equal(a["Status"], "Siap");
  assert.equal(a["Siap pada"], "2026-12-08 15:20");
  assert.equal(a["Catatan PIC"], "Laporan dihantar kepada KP pada 8/12.\nFail dalam Drive jabatan.");
  const m = taskMails(gas, /^Tugasan siap/);
  assert.equal(m.length, 1);
  assert.equal(m[0].to, SU);
  assert.equal(m[0].replyTo, "ujian1@example.com");
  assert.equal(m[0].subject, "Tugasan siap: Pensyarah Ujian 1 – Sediakan laporan audit MQS");
  assert.match(m[0].body, /Catatan \/ maklum balas PIC:\nLaporan dihantar kepada KP pada 8\/12\.\nFail dalam Drive jabatan\./);
  assert.match(m[0].body, /Mesyuarat: Mesyuarat Jabatan Bil\. 5\/2026/);
  assert.match(m[0].body, /Dilaporkan siap: 8\/12\/2026, 15:20/);
  // second press: already recorded, no second email
  const again = gas.ctx.confirmTask("tA", CODE_A, "Sekali lagi");
  assert.equal(again.ok, true);
  assert.equal(again.already, true);
  assert.equal(taskMails(gas, /^Tugasan siap/).length, 1);
  assert.match(page(gas, { task: "tA", k: CODE_A }), /sudah dilaporkan siap pada 8\/12\/2026, 15:20[\s\S]*Laporan dihantar kepada KP/);
  // the planner's next sync: done with the remark; a planner that says "not done" does not undo the PIC's Siap
  const res = sync(gas, [task()]);
  assert.deepEqual(res.tasks.tA, { st: "done", at: "2026-12-08 15:20", note: "Laporan dihantar kepada KP pada 8/12.\nFail dalam Drive jabatan." });
  assert.equal(rowOf(gas, "tA")["Status"], "Siap");
  assert.equal(gas.rec.locks, 0);
});

test("a task the SU already marked done still takes the PIC's remark; a cancelled one does not", () => {
  const gas = setup();
  sync(gas, [task({ done: true }), task({ id: "tB", code: CODE_B })]);
  assert.match(page(gas, { task: "tA", k: CODE_A }), /<textarea/);
  assert.equal(gas.ctx.confirmTask("tA", CODE_A, "Sudah dibuat minggu lepas").ok, true);
  assert.equal(rowOf(gas, "tA")["Status"], "Siap");
  sync(gas, [], ["tB"]);
  const p = page(gas, { task: "tB", k: CODE_B });
  assert.match(p, /telah dibatalkan oleh Setiausaha Jabatan/);
  assert.doesNotMatch(p, /<textarea/);
  const r = gas.ctx.confirmTask("tB", CODE_B, "Sudah siap");
  assert.equal(r.ok, false);
  assert.equal(r.state, "gone");
});

test("busy lock: the PIC is asked to press again; nothing is written", () => {
  const gas = setup();
  sync(gas, [task()]);
  const g2 = setup({ gas: { lockBusy: true } });
  assert.deepEqual(post(g2, { app: "jppp-tasks", key: KEY, tasks: [task()] }), { ok: false, error: "busy" });
  assert.equal(g2.ctx.confirmTask("tA", CODE_A, "Laporan siap").ok, false);
  assert.equal(g2.rec.emails.length, 0);
});

/* ---------------- Daily: reminder one day before, KJ alert after ---------------- */

function daily(gas, when) {
  gas.setNow(when);
  gas.rec.emails.length = 0;
  return gas.ctx.runCore_({ mark: true });
}

test("reminder one day before the due date: one email per PIC with each task's Siap link; once only", () => {
  const gas = setup();
  sync(gas, [
    task(),
    task({ id: "tB", code: CODE_B, text: "Kemas kini fail kursus", src: "" }),
    task({ id: "tC", code: CODE_C, who: "Pensyarah Ujian 3", email: "ujian3@example.com", date: "2026-12-10" }),
    task({ id: "tN", code: "KodTanpaPautan_00000001", who: "Pensyarah Ujian 4", email: "ujian4@example.com", linked: 0 })   // told before links existed
  ]);
  daily(gas, "2026-12-07T07:05:00+08:00");
  assert.equal(taskMails(gas, /^Peringatan/).length, 0, "two days before: nothing");
  const r = daily(gas, "2026-12-08T07:05:00+08:00");
  const m = taskMails(gas, /^Peringatan/);
  assert.equal(m.length, 1);
  assert.equal(m[0].to, "ujian1@example.com");
  assert.equal(m[0].replyTo, SU);
  assert.equal(m[0].subject, "Peringatan: 2 tugasan perlu siap esok (9/12/2026)");
  assert.equal(m[0].body, "Salam Pensyarah Ujian 1,\n\nPeringatan: tarikh akhir tugasan berikut ialah esok, Rabu, 9 Disember 2026.\n\n" +
    "1. Sediakan laporan audit MQS\n   Tarikh akhir: Rabu, 9 Disember 2026\n   Mesyuarat: Mesyuarat Jabatan Bil. 5/2026\n" +
    "   Selepas siap, tekan pautan ini dan tulis catatan ringkas:\n   " + WEBAPP + "?task=tA&k=" + CODE_A + "\n\n" +
    "2. Kemas kini fail kursus\n   Tarikh akhir: Rabu, 9 Disember 2026\n" +
    "   Selepas siap, tekan pautan ini dan tulis catatan ringkas:\n   " + WEBAPP + "?task=tB&k=" + CODE_B + "\n\n" +
    "Jika tugasan belum siap selepas tarikh akhir, Ketua Jabatan akan dimaklumkan secara automatik.\n\nTerima kasih.\n" +
    "JPPP Smart Planner, Jabatan Pengurusan Perniagaan & Perakaunan, KPTM Kuantan");
  assert.equal(rowOf(gas, "tA")["Peringatan"], "2026-12-08 07:05");
  assert.equal(rowOf(gas, "tN")["Peringatan"], "", "no link sent: not part of it");
  assert.equal(r.tasks.sent.length, 1);
  assert.match(gas.ctx.summary_(r), /Tugasan mesyuarat: 1 emel peringatan PIC, 0 amaran Ketua Jabatan\./);
  // the 10-minute check catching up the same morning does not send it again
  daily(gas, "2026-12-08T09:05:00+08:00");
  assert.equal(taskMails(gas, /^Peringatan/).length, 0);
  // the planner reads the reminder back
  assert.equal(sync(gas, [task()]).tasks.tA.rem, "2026-12-08 07:05");
});

test("missed the day before (or link sent that day): reminder on the due date says 'hari ini'; link sent on the due date: none", () => {
  const gas = setup();
  sync(gas, [
    task(),
    task({ id: "tB", code: CODE_B, who: "Pensyarah Ujian 2", email: "ujian2@example.com", linked: at("2026-12-09T08:00:00") })
  ]);
  daily(gas, "2026-12-09T07:05:00+08:00");
  const m = taskMails(gas, /^Peringatan/);
  assert.equal(m.length, 1);
  assert.equal(m[0].subject, "Peringatan: tugasan perlu siap hari ini (9/12/2026)");
  daily(gas, "2026-12-09T10:05:00+08:00");
  assert.equal(taskMails(gas, /^Peringatan/).length, 0, "tB was told today: no reminder");
});

test("not done after the due date: KJ alerted the next working day (cc SU, admin, PIC); not when done; once only", () => {
  const gas = setup({ gas: { full: true } });
  sync(gas, [
    task(),
    task({ id: "tB", code: CODE_B, who: "Pensyarah Ujian 2", email: "ujian2@example.com" }),
    task({ id: "tC", code: CODE_C, who: "Pensyarah Ujian 3", email: "ujian3@example.com", done: true })
  ]);
  gas.setNow("2026-12-09T16:00:00+08:00");
  gas.ctx.confirmTask("tB", CODE_B, "Selesai, dokumen dihantar");
  daily(gas, "2026-12-09T23:00:00+08:00");
  assert.equal(taskMails(gas, /belum siap/).length, 0, "on the due date: no alert");
  daily(gas, "2026-12-10T07:05:00+08:00");
  const m = taskMails(gas, /^Tugasan mesyuarat belum siap/);
  assert.equal(m.length, 1);
  assert.equal(m[0].to, KJ);
  assert.deepEqual(m[0].cc.split(","), [SU, ADMIN, "ujian1@example.com"]);
  assert.equal(m[0].replyTo, SU);
  assert.equal(m[0].subject, "Tugasan mesyuarat belum siap: Pensyarah Ujian 1 (10/12/2026)");
  assert.match(m[0].body, /^Salam Tuan\/Puan Ketua Jabatan,\n\nUntuk makluman, Pensyarah Ujian 1 belum melaporkan siap tugasan berikut selepas tarikh akhir:\n\n1\. Sediakan laporan audit MQS\n   Tarikh akhir: Rabu, 9 Disember 2026/);
  assert.match(m[0].body, /Dimaklumkan kepada PIC: 7\/12\/2026, 10:00; peringatan: 8\/12\/2026, 07:05|Dimaklumkan kepada PIC: 7\/12\/2026, 10:00/);
  assert.equal(rowOf(gas, "tA")["Amaran KJ"], "2026-12-10 07:05");
  daily(gas, "2026-12-11T07:05:00+08:00");
  assert.equal(taskMails(gas, /belum siap/).length, 0, "once only");
  // the PIC reports it done after the alert: the KJ gets a follow-up
  gas.setNow("2026-12-11T10:00:00+08:00");
  const r = gas.ctx.confirmTask("tA", CODE_A, "Lewat sedikit, sudah dihantar");
  assert.match(r.text, /\(selepas tarikh akhir\)/);
  const f = taskMails(gas, /^Susulan/);
  assert.equal(f.length, 1);
  assert.equal(f[0].to, KJ);
  assert.deepEqual(f[0].cc.split(","), [SU, ADMIN]);
  assert.match(f[0].body, /Susulan emel 10\/12\/2026, 07:05: Pensyarah Ujian 1 telah melaporkan tugasan berikut siap pada 11\/12\/2026, 10:00/);
  assert.equal(rowOf(gas, "tA")["Susulan KJ"], "2026-12-11 10:00");
  assert.equal(sync(gas, [task()]).tasks.tA.kj, "2026-12-10 07:05");
});

test("weekend: due Friday, alert on Monday; no KJ email: sent to the SU with a note", () => {
  const gas = setup({ props: { KJ_EMAIL: "" } });
  sync(gas, [task({ date: "2026-12-11" })]);
  daily(gas, "2026-12-12T07:05:00+08:00");
  daily(gas, "2026-12-13T07:05:00+08:00");
  assert.equal(taskMails(gas, /belum siap/).length, 0, "Saturday and Sunday: nothing");
  daily(gas, "2026-12-14T07:05:00+08:00");
  const m = taskMails(gas, /belum siap/);
  assert.equal(m.length, 1);
  assert.equal(m[0].to, SU);
  assert.match(m[0].body, /^UNTUK SU: emel ini dihantar kepada anda, bukan kepada Ketua Jabatan/);
});

test("link sent after the due date: the KJ is alerted only after the day it was sent", () => {
  const gas = setup();
  sync(gas, [task({ date: "2026-12-04", linked: at("2026-12-08T09:00:00") })]);
  daily(gas, "2026-12-08T10:00:00+08:00");
  assert.equal(taskMails(gas, /belum siap/).length, 0);
  daily(gas, "2026-12-09T07:05:00+08:00");
  assert.equal(taskMails(gas, /belum siap/).length, 1);
});

test("test run (Uji tanpa hantar) lists the task emails and sends nothing", () => {
  const gas = setup({ gas: { promptText: "8/12/2026" } });
  sync(gas, [task()]);
  gas.ctx.testRun();
  const a = gas.rec.alerts[gas.rec.alerts.length - 1];
  assert.match(a.message, /Tugasan mesyuarat \(tab Tugasan\):\n- Peringatan kepada Pensyarah Ujian 1 \(ujian1@example.com\): 1 tugasan/);
  assert.equal(gas.rec.emails.length, 0);
  assert.equal(rowOf(gas, "tA")["Peringatan"], "");
});

/* ---------------- Menu: the planner key ---------------- */

test("Kunci planner: creates the key once, shows the one-tap setup link; NO makes a new key", () => {
  const gas = setup({ props: { TASK_KEY: "" } });
  const k1 = gas.ctx.taskKeyMenu();
  assert.match(k1, /^[0-9a-f]{40}$/);
  assert.equal(gas.store.TASK_KEY, k1);
  assert.deepEqual(gas.rec.inserted, ["Tugasan"]);
  const d = gas.rec.dialogs[0];
  assert.equal(d.title, "Kunci planner (Tugasan)");
  assert.ok(d.html.includes("https://hafizi-ui.github.io/planner/#siap=" + encodeURIComponent(WEBAPP) + "|" + k1), "setup link");
  assert.ok(d.html.includes("value=\"" + k1 + "\""));
  const g2 = setup({ gas: { alertButton: "YES" } });
  assert.equal(g2.ctx.taskKeyMenu(), KEY, "YES: same key");
  const g3 = setup({ gas: { alertButton: "NO" } });
  const k3 = g3.ctx.taskKeyMenu();
  assert.notEqual(k3, KEY);
  assert.equal(g3.store.TASK_KEY, k3);
  const g4 = setup({ gas: { noUi: true } });
  assert.equal(g4.ctx.taskKeyMenu(), null, "not callable from the web page");
});

/* ---------------- Shared list (v2): the four planner accounts see the same tasks ---------------- */

// A planner task as the planner keeps it (data) and the columns the Sheet shows
function full(o) {
  const d = Object.assign({ id: "sA", text: "Sediakan minit mesyuarat", q: "delegate", origin: "delegate", done: false, created: at("2026-12-07T08:00:00"),
    date: "2026-12-10", who: "Pensyarah Ujian 1", src: "Mesyuarat Jabatan Bil. 5/2026" }, o || {});
  return { id: d.id, code: d.code || "", text: d.text, who: d.who, email: "ujian1@example.com", date: d.date, src: d.src, grp: "",
    notified: d.notifiedAt || 0, linked: d.linkAt || 0, done: d.done, mod: d.mod, data: d };
}
const sync2 = (gas, user, since, tasks, gone) => post(gas, { app: "jppp-tasks", v: 2, key: KEY, user, since: since || 0, tasks: tasks || [], gone: gone || [] });
const byIdOf = (res) => Object.fromEntries(res.rows.map((r) => [r.id, r]));

test("v2: a task added by one account (not sent yet, no code) reaches the other account with all its data", () => {
  const gas = setup();
  const a = sync2(gas, "iffah", 0, [full({ mod: at("2026-12-07T08:30:00") })]);
  assert.equal(a.ok, true);
  assert.equal(a.v, 2);
  assert.equal(a.srv, at("2026-12-07T09:00:00"));
  const row = rowOf(gas, "sA");
  assert.equal(row["Oleh"], "iffah");
  assert.equal(row["Status"], "Belum siap");
  assert.equal(row["Kod"], "");
  assert.equal(JSON.parse(row["Data planner"]).text, "Sediakan minit mesyuarat");
  // another account, first sync (since 0): gets every row
  gas.setNow("2026-12-07T09:05:00+08:00");
  const b = sync2(gas, "hafizi", 0, []);
  assert.deepEqual(b.rows.map((r) => r.id), ["sA"]);
  assert.equal(b.rows[0].data.who, "Pensyarah Ujian 1");
  assert.equal(b.rows[0].mod, at("2026-12-07T08:30:00"));
  assert.equal(b.rows[0].by, "iffah");
  assert.deepEqual(b.tasks.sA, { st: "open" });
  // nothing changed since: nothing comes back
  const c = sync2(gas, "hafizi", b.srv + 1, []);
  assert.deepEqual(c.rows, []);
  // no PIC reminder or KJ alert for a task that was never sent with a link
  gas.setNow("2026-12-14T09:00:00+08:00");
  assert.equal(gas.ctx.tasksDaily_({ dry: true }).plan.remind.length, 0);
  assert.equal(gas.ctx.tasksDaily_({ dry: true }).plan.kj.length, 0);
});

test("v2: the newest change wins; an older change is ignored and the newer row is sent back", () => {
  const gas = setup();
  sync2(gas, "iffah", 0, [full({ mod: at("2026-12-07T08:30:00") })]);
  const first = sync2(gas, "hafizi", 0, []);
  gas.setNow("2026-12-07T09:10:00+08:00");
  sync2(gas, "hafizi", first.srv, [full({ text: "Sediakan minit mesyuarat (draf 2)", mod: at("2026-12-07T09:09:00") })]);
  assert.equal(rowOf(gas, "sA")["Tugasan"], "Sediakan minit mesyuarat (draf 2)");
  assert.equal(rowOf(gas, "sA")["Oleh"], "hafizi");
  // Iffah's phone was offline and sends an older edit
  gas.setNow("2026-12-07T09:20:00+08:00");
  const late = sync2(gas, "iffah", first.srv, [full({ text: "Teks lama", mod: at("2026-12-07T08:45:00") })]);
  assert.equal(rowOf(gas, "sA")["Tugasan"], "Sediakan minit mesyuarat (draf 2)", "older edit ignored");
  assert.equal(byIdOf(late).sA.data.text, "Sediakan minit mesyuarat (draf 2)", "the newer task comes back");
  assert.equal(byIdOf(late).sA.mod, at("2026-12-07T09:09:00"));
});

test("v2: a deletion reaches every account; the done record stays; a later edit brings the task back", () => {
  const gas = setup();
  sync2(gas, "iffah", 0, [full({ mod: at("2026-12-07T08:30:00"), code: CODE_A, linkAt: at("2026-12-07T08:30:00"), notifiedAt: at("2026-12-07T08:30:00") }),
    full({ id: "sB", text: "Tugasan siap", done: true, doneAt: at("2026-12-07T08:40:00"), mod: at("2026-12-07T08:40:00") })]);
  const h0 = sync2(gas, "hafizi", 0, []);
  gas.setNow("2026-12-07T10:00:00+08:00");
  const d = sync2(gas, "iffah", h0.srv, [], [{ id: "sA", mod: at("2026-12-07T09:59:00") }, { id: "sB", mod: at("2026-12-07T09:59:00") }]);
  assert.equal(d.ok, true);
  const a = rowOf(gas, "sA"), b = rowOf(gas, "sB");
  assert.equal(a["Status"], "Dibatalkan", "open task: cancelled, so no reminder");
  assert.equal(a["Dipadam"], "2026-12-07 10:00");
  assert.equal(a["Data planner"], "");
  assert.equal(b["Status"], "Siap (SU)", "finished task keeps its record");
  assert.equal(b["Dipadam"], "2026-12-07 10:00");
  // the PIC's link now says the task was cancelled
  assert.match(page(gas, { task: "sA", k: CODE_A }), /dibatalkan/);
  // the other account learns it on its next sync
  gas.setNow("2026-12-07T10:01:00+08:00");
  const h1 = sync2(gas, "hafizi", h0.srv, []);
  assert.deepEqual(h1.rows.map((r) => [r.id, r.del === true]).sort(), [["sA", true], ["sB", true]]);
  assert.equal(h1.rows[0].data, undefined);
  // a deletion older than the last edit does nothing; an edit newer than the deletion brings the task back
  sync2(gas, "hafizi", h1.srv, [full({ id: "sA", text: "Dihidupkan semula", mod: at("2026-12-07T10:01:00"), code: CODE_A })]);
  assert.equal(rowOf(gas, "sA")["Status"], "Belum siap");
  assert.equal(rowOf(gas, "sA")["Dipadam"], "");
  sync2(gas, "iffah", h1.srv, [], [{ id: "sA", mod: at("2026-12-07T09:30:00") }]);
  assert.equal(rowOf(gas, "sA")["Dipadam"], "", "stale deletion ignored");
});

test("v2: a PIC's Siap and the daily reminder reach every account on the next sync", () => {
  const gas = setup();
  const t = full({ mod: at("2026-12-07T08:30:00"), code: CODE_A, linkAt: at("2026-12-07T08:30:00"), notifiedAt: at("2026-12-07T08:30:00"), date: "2026-12-09" });
  const s0 = sync2(gas, "iffah", 0, [t]);
  gas.setNow("2026-12-08T07:05:00+08:00");
  gas.ctx.tasksDaily_({});
  assert.equal(rowOf(gas, "sA")["Peringatan"], "2026-12-08 07:05");
  const s1 = sync2(gas, "hafizi", s0.srv, []);
  assert.equal(s1.tasks.sA.rem, "2026-12-08 07:05");
  gas.setNow("2026-12-08T15:20:00+08:00");
  assert.equal(gas.ctx.confirmTask("sA", CODE_A, "Minit telah diedarkan.").ok, true);
  const s2 = sync2(gas, "afiqah", s1.srv, []);
  assert.deepEqual(s2.tasks.sA, { st: "done", at: "2026-12-08 15:20", note: "Minit telah diedarkan.", rem: "2026-12-08 07:05" });
});

test("v2: rows from before the shared list come as columns; a planner with an older version still syncs", () => {
  const gas = setup();
  sync(gas, [task()]);                       // v1 planner
  const r = sync2(gas, "hafizi", 0, []);
  assert.equal(r.rows[0].id, "tA");
  assert.equal(r.rows[0].data, undefined);
  assert.equal(r.rows[0].cols.text, "Sediakan laporan audit MQS");
  assert.equal(r.rows[0].cols.linked, "2026-12-07 10:00");
  assert.equal(r.rows[0].mod, 0);
  // a v2 task with bad data is skipped; v1 still needs a code
  const bad = sync2(gas, "hafizi", 0, [Object.assign(full({ id: "sX", mod: at("2026-12-07T08:00:00") }), { data: { id: "lain" } }),
    Object.assign(full({ id: "sY" }), { mod: "x" })]);
  assert.equal(bad.ok, true);
  assert.equal(rowOf(gas, "sX"), null);
  assert.equal(rowOf(gas, "sY"), null);
  const v1 = sync(gas, [task({ id: "tN", code: "" })]);
  assert.deepEqual(Object.keys(v1.tasks), []);
});
