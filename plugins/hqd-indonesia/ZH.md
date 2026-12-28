# HQD 印尼销售只读助手

[一键开通 Dot 网页只读](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#dot/start) · [MITNC-1.0 许可证](LICENSE)

只用 Dot 时，请在 ChatGPT 桌面应用的内置浏览器打开上方链接，登录本人受邀账号并一键永久开通。有临时授权时点「一键升级为永久」。无需另行审批。保持页面打开，复制指令给 Dot 即可尝试使用站点工具。以下步骤仅适用于独立的 Codex 插件。

在 [个人助手授权](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#manage/connectors) 选择「其他个人助手」。通过安全凭据管理器让 Codex 进程读取环境变量 `HQD_ASSISTANT_KEY`，再打开新会话。安装插件不会增加账号的可见范围。请勿在聊天里发送密钥，也不要把密钥写到配置文件。

## 常用查询

| 想了解什么 | 可以向 Codex 这样提问 |
|---|---|
| 数据范围 | 请调用 `hqd_status`，说明可查范围和资料截止日。 |
| 销售进展 | 请用 `get_indonesia_sales_brief` 查询全部期间，分别列计划店次、实际拜访和签单笔数。 |
| 价格凭据 | 请用 `hqd_price_coverage` 核查本月是否有实际供货和终端成交依据，保留币种和单位。 |

日期按雅加达业务日计算。指定日期范围时，同时给出起止日。原表缺失的金额、数量或单位保留为未知。授权只允许查询汇总，不能修改业务记录。

## 如果连接失败

- 看不到工具时，检查插件是否启用，并重新启动配置了凭据的 Codex。不要打印环境变量的值。
- 提示未授权时，请在销售站核对凭据是否已领取、过期或被撤销。授权已失效时，在站内重新申请并替换安全凭据。
- 当前插件与 ChatGPT Dot 站点插件独立。若当前客户端无法使用该连接，可先打开[老板简报](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#board)。
