// Chạy trên bản mã nguồn đã kiểm tra bằng lệnh node kiem-tra.cjs
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const vm = require('node:vm');
const html = readFileSync(join(__dirname, 'index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script, 'Thiếu mã xử lý của website');
new vm.Script(script);
const stop = script.indexOf("function research()");
assert.ok(stop > 0, 'Cần cập nhật điểm tách phần tính toán khỏi giao diện');
const check = `
  const checkFull = study();
  omit = true;
  const checkWithoutL40 = study();
  days = 10;
  const checkCash = cases();
  ({codes:companies.length, observations:rows.length, valid:valid.length,
    base:calc(), median:groups[1].roe, n:checkFull.n, rise:checkFull.rise,
    pooled:checkFull.pooled, mid:checkFull.mid, smaller:checkWithoutL40.n,
    without:checkWithoutL40.pooled, cash:checkCash.cash, saving:checkCash.saving})
`;
const r = vm.runInNewContext(script.slice(0,stop) + check, {TextEncoder,TextDecoder}, {timeout:5000});
const expected = {codes:40,observations:280,valid:277,n:35,rise:18,smaller:34};
const rates = {roe:r.base.roe,roa:r.base.roa,ros:r.base.ros,...r};
for (const [key, value] of Object.entries(expected)) assert.equal(r[key],value,key);
const points = {roe:8,roa:2,ros:3,median:4.49,pooled:4.24,mid:0.19,without:2.46,cash:27.40,saving:2.19};
for (const [key, value] of Object.entries(points)) {
  assert.ok(Number.isFinite(rates[key]),key);
  assert.equal(Number(rates[key].toFixed(2)),value,key);
}
console.log('Đạt ' + (Object.keys(expected).length + Object.keys(points).length) + ' mốc đối chiếu của bản 2019–2025.');
