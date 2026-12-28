#!/usr/bin/env node
// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// Public MCP stdio client. Only a fixed, authenticated HTTPS service supplies data.
import { once } from 'node:events';

const base = 'https://jkgiyplivazufmpvbiij.supabase.co/functions/v1/hqd-assistant/v1/';
const serviceKey = process.env.HQD_ASSISTANT_KEY || '';
delete process.env.HQD_ASSISTANT_KEY;

const period = ['latest', 'all', 'today', 'yesterday', 'week', 'month'];
const date = { type: 'string', format: 'date', description: '雅加达业务日，格式 YYYY-MM-DD。起止日期须同时提供。' };
const filters = {
  period: { type: 'string', enum: period, description: '默认为 latest。选择时段或自定义日期范围，二选一。' },
  from: date,
  to: date,
  area: { type: 'string', minLength: 1, maxLength: 64, description: '已获授权的区域名称。省略时查询本人授权范围。' }
};
const definitions = [
  ['hqd_status', 'status', '检查个人授权范围、汇总版本与数据截止日。', {}],
  ['get_indonesia_sales_brief', 'sales-brief', '查询印尼销售汇总。拜访、签单、进货和实销分开统计，缺数保持未知。', filters],
  ['hqd_price_coverage', 'price-coverage', '查询同规格商品的渠道报价与实际成交证据覆盖，保留币种和计价单位。', {
    ...filters,
    sku: { type: 'string', minLength: 1, maxLength: 80, description: '商品或规格关键词。请勿填写客户或订单标识。' },
    currency: { type: 'string', enum: ['CNY', 'IDR'] }
  }]
];
const tools = definitions.map(([name, , description, properties]) => ({
  name, description, inputSchema: { type: 'object', properties, additionalProperties: false },
  annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: true }
}));
const paths = new Map(definitions.map(([name, path]) => [name, path]));
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const has = (obj, k) => Object.hasOwn(obj, k);
function validDate(value) {
  if (typeof value !== 'string' || !/^[12]\d{3}-\d\d-\d\d$/.test(value)) return false;
  const ms = Date.parse(value);
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === value;
}
function validArgs(name, args) {
  if (!record(args)) return false;
  const allowed = tools.find(t => t.name === name).inputSchema.properties;
  for (const [k, v] of Object.entries(args)) {
    if (!has(allowed, k) || typeof v !== 'string' || !v.trim()) return false;
    if (allowed[k].enum && !allowed[k].enum.includes(v)) return false;
    if (k === 'area' && !/^[\p{L}\p{M} ()/-]{1,64}$/u.test(v)) return false;
    if (k === 'sku' && (!/^[\p{L}\p{N} _.,/-]{1,80}$/u.test(v) || /\d{7}/.test(v))) return false;
    if (serviceKey && v.includes(serviceKey)) return false;
  }
  if (has(args, 'from') || has(args, 'to')) {
    return !has(args, 'period') && validDate(args.from) && validDate(args.to) && args.from <= args.to;
  }
  return true;
}

const fail = text => ({ isError: true, content: [{ type: 'text', text }] });
async function call(name, args) {
  if (!validArgs(name, args)) return fail('参数无效。请核对日期范围、区域和商品筛选条件。');
  if (!/^[\x21-\x7e]{1,2048}$/.test(serviceKey) || serviceKey.includes('$' + '{')) {
    return fail('请在本地为客户端设置 HQD_ASSISTANT_KEY，重启后再试。');
  }
  const url = new URL(paths.get(name), base);
  for (const [k, v] of Object.entries(args)) url.searchParams.set(k, v);
  try {
    const res = await fetch(url, {
      method: 'GET', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(15000),
      headers: { Accept: 'application/json', 'X-HQD-Key': serviceKey }
    });
    if (!res.ok || !/^application\/json\b/i.test(res.headers.get('content-type') || '')) {
      await res.body?.cancel();
      if (res.status === 401) return fail('凭据无效、过期或已撤销，请在销售站检查授权。');
      if (res.status === 403) return fail('当前授权不允许此查询，请核对授权范围。');
      if (res.status === 429) return fail('请求较频繁，请稍后重试。');
      if (res.status === 400) return fail('服务未接受筛选条件，请检查参数。');
      return fail('查询暂时不可用。');
    }
    const parts = [];
    let size = 0;
    for await (const part of res.body) {
      size += part.byteLength;
      if (size > 1024 * 1024) return fail('结果过大，请缩小查询范围。');
      parts.push(part);
    }
    const data = JSON.parse(Buffer.concat(parts).toString('utf8'));
    if (!record(data) || data.error || data.只读 !== true) return fail('服务未返回预期的只读汇总。');
    const text = JSON.stringify(data);
    if (text.includes(serviceKey) || text.includes(JSON.stringify(serviceKey).slice(1, -1))) {
      return fail('服务响应异常，已阻止返回。');
    }
    return { content: [{ type: 'text', text }], structuredContent: data };
  } catch {
    // Never echo exceptions, headers, request URLs or upstream error bodies to the host.
    return fail('未能读取汇总，请检查网络连接或稍后重试。');
  }
}

const versions = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const error = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
let initialized = false;
async function handle(msg) {
  if (!record(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return error(null, -32600, 'Invalid Request');
  }
  if (!has(msg, 'id')) return;
  const { id, method, params = {} } = msg;
  if (!(typeof id === 'string' || Number.isSafeInteger(id))) return error(null, -32600, 'Invalid Request');
  if (typeof id === 'string' && serviceKey && id.includes(serviceKey)) return error(null, -32600, 'Invalid Request');
  const ok = result => ({ jsonrpc: '2.0', id, result });
  if (!record(params)) return error(id, -32602, 'Invalid params');
  if (method === 'ping') return ok({});
  if (method === 'initialize') {
    if (initialized) return error(id, -32600, 'Already initialized');
    if (typeof params.protocolVersion !== 'string') return error(id, -32602, 'Invalid params');
    initialized = true;
    return ok({
      protocolVersion: versions.includes(params.protocolVersion) ? params.protocolVersion : versions[0],
      capabilities: { tools: { listChanged: false } },
      serverInfo: { name: 'hqd-indonesia', version: '1.1.0' }
    });
  }
  if (!initialized) return error(id, -32002, 'Initialize first');
  if (method === 'tools/list') return ok({ tools });
  if (method === 'tools/call') {
    if (!paths.has(params.name) || Object.keys(params).some(k => !['name', 'arguments', '_meta'].includes(k))) {
      return error(id, -32602, 'Unknown tool or invalid params');
    }
    return ok(await call(params.name, has(params, 'arguments') ? params.arguments : {}));
  }
  return error(id, -32601, 'Method not found');
}

async function reply(msg) {
  if (!msg) return;
  if (!process.stdout.write(JSON.stringify(msg) + '\n')) await once(process.stdout, 'drain');
}
async function processLine(line) {
  if (!line.trim()) return;
  let input;
  try { input = JSON.parse(line); }
  catch { return reply(error(null, -32700, 'Parse error')); }
  await reply(await handle(input));
}
async function main() {
  // Limit each line even when the caller never terminates the oversized frame.
  let partial = '', discard = false;
  process.stdin.setEncoding('utf8');
  for await (const chunk of process.stdin) {
    const lines = chunk.split('\n');
    for (let i = 0; i < lines.length; i++) {
      if (!discard) {
        partial += lines[i];
        if (Buffer.byteLength(partial) > 65536) { discard = true; partial = ''; }
      }
      if (i === lines.length - 1) break;
      if (discard) await reply(error(null, -32600, 'Request too large'));
      else await processLine(partial);
      partial = ''; discard = false;
    }
  }
  if (partial && !discard) await processLine(partial);
}
main().catch(() => { process.exitCode = 1; });
