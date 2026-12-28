# HQD Indonesia for Codex

[一键永久开通 Dot 网页只读](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#dot/start) · [Aktifkan Dot](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#dot/start) · [MITNC-1.0](LICENSE)

[中文使用指南](plugins/hqd-indonesia/ZH.md) · [Panduan Bahasa Indonesia](plugins/hqd-indonesia/ID.md)

## 用 Codex 安装

本仓库提供一个 Codex 插件市场。插件直连只读 MCP 服务，使用本人授权。已设置本仓库的本地 stdio 连接时，两种方式选一种。此仓库无法安装或共享个人 ChatGPT Pro 站点的 Dot 插件。

1. 使用本人的受邀账号打开[销售站个人助手授权](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=zh#manage/connectors)，选择「其他个人助手」。首次使用可选择一天。长期授权如需批准，在「我的授权」领取。
2. 用本机凭据管理器将本人凭据作为环境变量 `HQD_ASSISTANT_KEY` 注入 Codex 进程。不要把值写入插件、脚本、配置文件、命令历史或聊天。每个使用者单独授权。
3. 使用支持 `codex plugin` 的 Codex CLI 执行下面的安装命令。重新启动已继承环境变量的 Codex，再新建会话。

## Instal melalui Codex

Marketplace ini menyediakan plugin Codex yang terhubung langsung ke layanan MCP hanya baca. Pilih satu cara koneksi, melalui plugin ini atau melalui klien stdio lokal. Repositori ini tidak memasang atau membagikan plugin Dot dari situs ChatGPT Pro pribadi.

1. Buka [akses asisten pribadi di portal penjualan](https://hqd-indonesia-sales.fdyb.chatgpt.site/?lang=id#manage/connectors) dengan akun undangan Anda. Pilih “Asisten pribadi lain”. Untuk uji pertama, pilih satu hari. Jika izin jangka panjang memerlukan persetujuan, ambil kredensial dari daftar akses setelah disetujui.
2. Gunakan pengelola kredensial untuk menyediakan variabel lingkungan `HQD_ASSISTANT_KEY` kepada proses Codex. Jangan menulis nilainya di plugin, skrip, konfigurasi, riwayat perintah, atau percakapan. Setiap pengguna harus memiliki izin sendiri.
3. Jalankan perintah berikut di Codex CLI yang mendukung `codex plugin`. Mulai ulang Codex dengan variabel lingkungan tersebut, lalu buka sesi baru.

### 安装 / Instalasi

```sh
codex plugin marketplace add FandeYIbiao07/hqd-indonesia-plugin
codex plugin add hqd-indonesia@hqd-tools
codex plugin list --marketplace hqd-tools
```

已下载完整仓库时，可在仓库根目录用 `codex plugin marketplace add .` 替代第一条命令。Windows 中如果 `codex` 指向不可用的脚本，而已装原生程序，可改用 `codex.exe`。

Jika seluruh repositori sudah tersedia di komputer, jalankan `codex plugin marketplace add .` dari direktori utama repositori untuk menggantikan perintah pertama. Di Windows, gunakan `codex.exe` bila skrip `codex` tidak berfungsi dan program tersebut sudah terpasang.

### 验证 / Verifikasi

- 在新会话里输入「请调用 `hqd_status`，告诉我授权范围和资料截止日」。安装成功仅表示客户端已识别插件。使用个人凭据成功查询后，才表示有数据访问权。
- Di sesi baru, minta “Gunakan `hqd_status` untuk memeriksa cakupan akses dan tanggal terakhir data.” Pemasangan hanya menunjukkan bahwa Codex mengenali plugin. Kueri yang berhasil memastikan akun Anda memiliki akses data.

### 移除 / Hapus

```sh
codex plugin remove hqd-indonesia@hqd-tools
codex plugin marketplace remove hqd-tools
```

若不再使用，请在销售站撤销本人的授权，并从凭据管理器中删除相应变量。卸载插件不会撤销站内授权。

Jika tidak lagi digunakan, cabut izin Anda di portal penjualan dan hapus variabel terkait dari pengelola kredensial. Menghapus plugin tidak otomatis mencabut izin di portal.

[OpenAI 插件市场与安装文档 / Dokumentasi plugin OpenAI](https://developers.openai.com/plugins/build/plugins) · [Codex MCP](https://developers.openai.com/codex/mcp)
