// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const here = relative => fileURLToPath(new URL(relative, import.meta.url));
const mock = here('./mock.cjs');
const server = here('../bin/hqd-indonesia.mjs');
const init = {
  jsonrpc: '2.0', id: 1, method: 'initialize',
  params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'offline', version: '1.0' } }
};
const ready = { jsonrpc: '2.0', method: 'notifications/initialized' };
const list = { jsonrpc: '2.0', id: 2, method: 'tools/list' };
const status = 'hqd_status', sales = 'get_indonesia_sales_brief', prices = 'hqd_price_coverage';
const invoke = (id, name, args = {}) => ({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } });
function batch(lines, configured = true) {
  const fake = randomBytes(24).toString('hex');
  const env = {};
  if (process.env.SystemRoot) env.SystemRoot = process.env.SystemRoot;
  if (configured) env.HQD_ASSISTANT_KEY = fake;
  const res = spawnSync(process.execPath, ['--require', mock, server], {
    env, encoding: 'utf8', windowsHide: true, timeout: 20000,
    input: lines.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join('\n') + '\n'
  });
  assert.equal(res.status, 0, 'The isolated client should exit cleanly');
  assert.equal(res.stderr.length, 0, 'The client wrote an unexpected diagnostic');
  assert(!res.stdout.includes(fake), 'Credential disclosure');
  return res.stdout.trim().split('\n').map(line => JSON.parse(line));
}
const [ack, tools, st, brief, price] = batch([
  init, ready, list, invoke(3, status), invoke(4, sales, { period: 'all', area: 'Test Region' }),
  invoke(5, prices, { from: '2032-02-28', to: '2032-02-29', sku: 'DEMO 0.1', currency: 'IDR' })
]);
assert.equal(ack.result.protocolVersion, '2025-06-18');
assert.deepEqual(tools.result.tools.map(t => t.name), [status, sales, prices]);
assert(tools.result.tools.every(t => t.annotations.readOnlyHint && !t.inputSchema.additionalProperties));
for (const [msg, path] of [[st, 'status'], [brief, 'sales-brief'], [price, 'price-coverage']]) {
  assert.equal(msg.result.structuredContent.endpoint, path);
  assert.equal(msg.result.structuredContent.synthetic, true);
  assert.deepEqual(JSON.parse(msg.result.content[0].text), msg.result.structuredContent);
}
assert.deepEqual(brief.result.structuredContent.args, { period: 'all', area: 'Test Region' });
assert.deepEqual(price.result.structuredContent.args, { from: '2032-02-28', to: '2032-02-29', sku: 'DEMO 0.1', currency: 'IDR' });
const bad = [
  [status, { period: 'all' }], [sales, { url: 'https://example.invalid' }], [sales, { scope: 'all' }],
  [sales, { from: '2032-02-01' }], [sales, { from: '2031-02-29', to: '2032-03-02' }],
  [sales, { from: '2032-11-02', to: '2032-11-01' }],
  [sales, { period: 'all', from: '2032-01-01', to: '2032-01-07' }],
  [sales, { area: 'https://example.invalid' }], [sales, { area: 'X'.repeat(65) }],
  [sales, { period: 'year' }], [sales, { sku: 'Y' }], [sales, null],
  [prices, { currency: 'USD' }], [prices, { sku: '1234567' }],
  [prices, { sku: '\n' }], [prices, { sku: 'X'.repeat(81) }], [prices, { constructor: 'bad' }],
  [prices, JSON.parse('{"__proto__": {}}')]
];
const cases = batch([init, ...bad.map(([n, a], i) => invoke(10 + i, n, a)), invoke('after', status)]);
assert(cases.slice(1, -1).every(x => x.result.isError));
assert.equal(cases.at(-1).result.structuredContent.requests, 1, 'Invalid input must not reach the service');
const states = ['Denied', 'Expired', 'Rate', 'Error', 'Echo', 'Wrong', 'Bad', 'Huge', 'Redirect'];
const rejects = batch([init, ...states.map((area, i) => invoke(20 + i, sales, { area }))]);
assert(rejects.slice(1).every(x => x.result.isError));
const missing = batch([init, ready, list, invoke('none', status)], false);
assert.equal(missing[1].result.tools.length, 3);
assert(missing[2].result.isError);
const protocol = batch(['{bad', 'A'.repeat(65537), list, init, ready, invoke(8, 'unknown'), { ...list, method: 'write' }, { ...list, method: 'ping' }]);
assert.deepEqual(protocol.map(r => r.error?.code), [-32700, -32600, -32002, undefined, -32602, -32601, undefined]);
console.log('PASS: three offline tools, ' + bad.length + ' validation cases, ' + states.length + ' denied or faulty responses, missing credentials and protocol handling.');
