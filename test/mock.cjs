// SPDX-License-Identifier: LicenseRef-MITNC-1.1
// Rights-Reserved: TDM reserved under EU 2019/790 Art. 4(3), subject to LICENSE
// Offline preload used by the test process only. Never imports a production credential.
const expected = process.env.HQD_ASSISTANT_KEY;
const json = (body, init = {}) => new Response(JSON.stringify(body), {
  ...init, headers: { 'content-type': 'application/json' }
});
const host = 'https://jkgiyplivazufmpvbiij.supabase.co/functions/v1/hqd-assistant/v1/';
const routes = new Set(['status', 'sales-brief', 'price-coverage']);
let requests = 0;
globalThis.fetch = async (url, options) => {
  const path = url.origin + url.pathname;
  const endpoint = path.slice(host.length);
  const headers = new Headers(options.headers);
  if (!expected || !path.startsWith(host) || !routes.has(endpoint)
      || url.username || url.password || url.hash || url.href.includes(expected)
      || options.method !== 'GET' || options.redirect !== 'error' || !options.signal
      || headers.get('x-hqd-key') !== expected || headers.has('authorization')) {
    throw Error('Invalid transport');
  }
  requests++;
  const area = url.searchParams.get('area');
  if (area === 'Denied') return json({ error: expected }, { status: 403 });
  if (area === 'Expired') return json({ error: expected }, { status: 401 });
  if (area === 'Rate') return json({ error: expected }, { status: 429 });
  if (area === 'Error') throw Error(expected);
  if (area === 'Echo') return json({ 只读: true, echo: expected });
  if (area === 'Wrong') return json({ 只读: false });
  if (area === 'Huge') return json({ 只读: true, text: 'A'.repeat(1_048_576) });
  if (area === 'Bad') return new Response('broken', { headers: { 'content-type': 'application/json' } });
  if (area === 'Redirect') return new Response(null, { status: 302, headers: { location: 'https://example.invalid' } });
  return json({ 只读: true, synthetic: true, endpoint, requests, args: Object.fromEntries(url.searchParams) });
};
