// SPDX-License-Identifier: LicenseRef-MITNC-1.0
// Copyright (c) 2026 HQD Indonesia. See LICENSE for the full terms.
import { fileURLToPath } from 'node:url';

const bin = fileURLToPath(new URL('../bin/hqd-indonesia.mjs', import.meta.url));
console.log([
  '[mcp_servers.hqd_indonesia]',
  'command = ' + JSON.stringify(process.execPath),
  'args = [' + JSON.stringify(bin) + ']',
  'env_vars = ["HQD_ASSISTANT_KEY"]',
  'startup_timeout_sec = 15',
  'tool_timeout_sec = 30'
].join('\n'));
