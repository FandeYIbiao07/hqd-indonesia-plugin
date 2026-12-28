# 本地 MCP 客户端安装

使用 Dot 可以直接[一键永久开通网页只读](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#dot/start)，无需安装本地客户端。客户端及文档适用 [MITNC-1.0](LICENSE)。

本指南适用于 Codex CLI 和支持本地 MCP 标准输入输出（stdio）的客户端。客户端在你的电脑上运行，使用个人授权读取 HQD 印尼销售汇总。GitHub 下载不授予业务权限。销售站内的私有 Dot 插件使用另一套登录和授权方式，本指南不提供 ChatGPT Dot 一键安装。

支持远程 HTTP MCP 的 Codex 用户也可以按 [Codex 插件市场安装指引](CODEX.md) 操作。市场插件和本地 stdio 客户端使用同名服务与工具，**请只选择一种安装方式**。

## 1. 获取客户端并离线自测

安装 Node.js 18 或更新版本，建议使用仍获安全更新的 LTS 版本。在终端运行

```sh
git clone https://github.com/FandeYIbiao07/hqd-indonesia-plugin.git
cd hqd-indonesia-plugin
node --version
npm test
```

无需下载运行依赖。测试使用临时随机值和模拟响应，既不需要销售账号，也不向服务发送请求。测试成功后会看到 `PASS`。

## 2. 获取个人授权

在 HQD 印尼销售站打开「个人助手授权」，使用本人账号选择「其他个人助手」，再选有效期。按页面提示创建或申请，审批通过后由本人领取。请保存到本机凭据管理器，使用专门为这个客户端创建的凭据。

客户端只读取环境变量 `HQD_ASSISTANT_KEY`。不要把凭据填在对话、命令参数、网址、配置文件、截图或 Git 仓库中。客户端收到授权汇总后，会把结果交给发起调用的 MCP 宿主，请仅在获准处理这些数据的宿主中启用。

## 3. 在 Codex CLI 中启用

在仓库根目录运行

```sh
node examples/codex-config.mjs
```

将输出的 `[mcp_servers.hqd_indonesia]` 配置段放入 Codex 的用户配置 `~/.codex/config.toml`。自定义了 `CODEX_HOME` 时使用该目录下的 `config.toml`。若存在同名段，直接更新它。生成器只输出当前机器上的 Node、脚本路径和环境变量名称，不读取密钥。移动仓库后需要重新生成配置。可参考 [Codex 的 MCP 配置文档](https://developers.openai.com/codex/mcp/)。

让启动 Codex 的进程获得环境变量，重启客户端。推荐使用系统凭据管理器注入。临时测试也可以在终端隐藏输入，退出后清理当前终端的变量。

**PowerShell**

```powershell
$env:HQD_ASSISTANT_KEY = [System.Net.NetworkCredential]::new('', (Read-Host 'HQD 个人授权' -AsSecureString)).Password
try {
    codex
} finally {
    Remove-Item -LiteralPath Env:HQD_ASSISTANT_KEY -ErrorAction SilentlyContinue
}
```

**Bash**

```bash
(
  read -r -s -p 'HQD 个人授权 ' HQD_ASSISTANT_KEY
  printf '\n'
  export HQD_ASSISTANT_KEY
  codex
)
```

在 Codex 的 MCP 工具列表中找到 `hqd_indonesia`。终端中直接运行 `node bin/hqd-indonesia.mjs` 会等待协议消息，不会出现聊天提示。请让宿主启动此进程。

## 其他本地 MCP 宿主

[通用配置示例](examples/mcp.json) 使用 `mcpServers` 格式。将参数中的示例路径替换为本机脚本的绝对路径。如果宿主找不到 Node，也将 `command` 替换为 Node 的绝对路径。通过宿主的安全环境变量功能将 `HQD_ASSISTANT_KEY` 传给这个服务器进程。不同宿主传递环境变量的方式可能不同。请直接以 Node 启动，避免包管理器的提示文字进入协议输出。

## 4. 检查可用工具

| 工具 | 用途 | 参数 |
| --- | --- | --- |
| `hqd_status` | 先核对范围和数据截止日 | 无 |
| `get_indonesia_sales_brief` | 获取销售汇总 | 可选 `period` 或 `from` 与 `to`，可加 `area` |
| `hqd_price_coverage` | 核对渠道价格证据 | 同上，另可选 `sku` 和 `currency` |

默认时段为 `latest`。还可选 `all`、`today`、`yesterday`、`week`、`month`。自定义起止日期使用 `YYYY-MM-DD`，按雅加达业务日计算，须同时提供且省略 `period`。币种可选 `CNY` 或 `IDR`。区域筛选受本人授权范围限制。

可以先让助手调用 `hqd_status`。确认授权有效后，请它用 `period=latest` 查询销售汇总，并把资料缺失与已核实的零值分开。

## 排查与移除

- 找不到工具时，先确认配置段和绝对路径，重新打开宿主。
- 工具存在却提示缺凭据时，检查宿主是否将指定变量传给了子进程。不要打印变量内容。
- 授权失败时，回销售站核对凭据是否到期或已撤销。越区请求无法通过更改参数来扩大权限。
- 移除客户端时，先在销售站撤销该项授权，清理凭据管理器中的变量，再删除对应 MCP 配置段并重启宿主。
