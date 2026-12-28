# HQD Indonesia · 印尼销售只读插件

**[用 ChatGPT 账号一键开通 Dot](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#dot/start)**　·　**[Aktifkan Dot dengan akun ChatGPT](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#dot/start)**　·　[MITNC-1.1](LICENSE)

受邀的所有者、合作伙伴、老板或操盘手可以用本人账号登录，点一次「一键开通 Dot · 1 天」。已有有效 Dot 授权会直接复用。无需下载代码或填写密钥。只有本人点击才会新建 24 小时的只读授权。

请在 ChatGPT 桌面应用的内置浏览器里打开并保留这个页面。在支持站点工具的账号和模型上，可点「复制给 Dot 的指令」并发给自己的 Dot。普通浏览器可以直接看销售汇总。[站点工具说明](https://help.openai.com/en/articles/20001423-using-site-tools-in-the-chatgpt-desktop-app)

Pemilik, mitra, bos dan operator yang diundang dapat masuk dengan akun masing-masing dan menekan **Aktifkan Dot · 1 hari**. Akses baca berlaku 24 jam. Izin yang masih aktif tetap digunakan. Buka halaman di browser bawaan ChatGPT desktop dan biarkan terbuka untuk memakai alat situs jika tersedia. Ringkasan juga dapat dibaca langsung di browser.

[中文指南](plugins/hqd-indonesia/ZH.md) · [Panduan Bahasa Indonesia](plugins/hqd-indonesia/ID.md) · [Codex 安装](CODEX.md) · [本地 MCP 接入](INSTALL.md)

向自己的助手查询销售汇总、资料截止日和价格依据。公开下载的内容只有客户端、使用说明和模拟测试。业务资料留在受权限控制的服务端。每位使用者需要独立授权。

## 可选安装方式 · Codex 和其他 MCP 客户端

1. 用本人获邀的 ChatGPT 账号进入[销售站个人助手授权](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#manage/connectors)。所有者、合作伙伴、老板、操盘手可以使用。
2. **使用本仓库时选择「其他个人助手」**。第一次建议选「一天」，确认后领取只显示一次的凭据。一周也可直接创建。一月或永久按下方规则审批。
3. 通过本机凭据管理器向客户端进程提供 `HQD_ASSISTANT_KEY`。请勿把值发给客服、写进聊天或提交到仓库。
4. 按下表选择一种安装方式，重启客户端并新建会话。先问「请调用 hqd_status，告诉我授权范围和资料截止日」。

| 使用环境 | 操作 |
| --- | --- |
| 支持插件市场的 Codex | [添加市场并安装插件](CODEX.md)，连接远程 MCP 服务 |
| 支持本地 stdio MCP 的助手 | [运行本地客户端](INSTALL.md)，需要 Node.js 18 或更新版本 |
| 已能使用原站点插件的 ChatGPT Dot | 在授权页单独选择「ChatGPT Dot」，通过原插件使用同一登录账号 |
| 只有浏览器 | [登录销售站查看老板简报](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#board)，不需要安装客户端 |

### Codex 快速安装

```sh
codex plugin marketplace add FandeYIbiao07/hqd-indonesia-plugin
codex plugin add hqd-indonesia@hqd-tools
codex plugin list --marketplace hqd-tools
```

**关于 Dot**　GitHub 提供独立的 Codex 插件和 MCP 客户端。原 ChatGPT Sites 插件的安装权限由平台管理。个人 Pro 账号无法将站点托管插件直接分享给其他 ChatGPT 账号。GitHub 网址、站点邀请和 API Key 均不能替代 Dot 端的插件安装。详见 [OpenAI 的站点插件共享说明](https://help.openai.com/en/articles/20001547-hosting-a-plugin-with-chatgpt-sites)。

## 谁审批

- 所有者可以直接确认本人的四档授权。合作伙伴的长期申请由所有者审批。老板、操盘手的长期申请由所有者或合作伙伴审批。申请人不能审批自己的申请。
- 审批人登录[个人助手授权](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#manage/connectors)，在「长期授权审批」中核对申请人、用途和期限。批准后，申请人回「我的授权」领取，再配置客户端。
- 失去相应权限、到期或撤销后不能继续查询。停用时在站内撤销授权，并移除本机凭据。仅卸载插件不会撤销授权。

## 三项工具

| 工具 | 示例 |
| --- | --- |
| `hqd_status` | 核对数据范围和最后业务日。 |
| `get_indonesia_sales_brief` | 按 `period=all` 分别查计划、实际拜访和签单。 |
| `hqd_price_coverage` | 检查某规格的供货价和终端成交价各有什么凭据。 |

工具仅读取获准的汇总。查询筛选条件会发往 HQD 服务，汇总结果会交给你选择的助手。请勿把客户姓名、联系方式或原始凭证填入筛选条件。缺数据时保留未知，配货申请量不能直接算作销量。

## Untuk pengguna Indonesia

1. Buka [Izin asisten pribadi](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#manage/connectors) dengan akun yang diundang. Pilih **Asisten pribadi lain** untuk versi GitHub. Coba masa berlaku satu hari terlebih dahulu.
2. Simpan kredensial di pengelola kredensial lokal. Gunakan [panduan instalasi Codex](CODEX.md) atau klien MCP lokal. Jangan kirim kunci melalui percakapan.
3. Minta asisten menjalankan `hqd_status` untuk memeriksa cakupan dan tanggal data. Lihat [panduan kueri](plugins/hqd-indonesia/ID.md).
4. Izin bulanan atau permanen bagi mitra memerlukan persetujuan pemilik. Bagi bos dan operator, pemilik atau mitra dapat menyetujuinya. Setelah disetujui, pemohon mengambil kredensial di halaman izin.
5. Paket GitHub ini tidak memasang plugin pribadi ChatGPT Dot. Jika Anda belum mendapat akses ke plugin Dot, gunakan klien yang kompatibel atau [buka ringkasan di situs](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#board).

## 许可证 / Lisensi

本仓库的插件、客户端、示例、测试及文档统一使用 [MIT + No Capture 1.1](LICENSE)（`LicenseRef-MITNC-1.1`）。请按完整许可条款使用及分发。NC 指 No Capture，符合条件的商业使用仍获许可。软件许可不授予访问业务数据的权限。

Lisensi [MITNC-1.1](LICENSE) berlaku untuk seluruh paket, termasuk plugin, klien, contoh, pengujian, dan dokumentasi. Izin penggunaan perangkat lunak tidak memberikan akses ke data bisnis.

## 验证客户端

在仓库根目录运行 `npm test`。测试使用模拟响应，不读取销售数据。真实连接验证需要各自的有效凭据。报告问题时只提供客户端类型、插件版本、出错步骤和脱敏错误，不附密钥、客户信息或经营记录。
