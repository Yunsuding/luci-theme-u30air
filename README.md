# luci-theme-u30air — OpenWrt / ImmortalWrt 深色玻璃拟态 LuCI 主题

> [!WARNING]
> **测试版本声明（Beta / `v1.0.0-beta.1`，未经实机安装验证）**
>
> - 本仓库当前为 **测试版本**，**没有在真实 OpenWrt / ImmortalWrt 路由器上实际安装和运行验证过**。
> - 目前仅在离线环境下完成了 `ucode` 模板定界符校验、CSS/JS 语法检查、`.ipk` 包结构校验以及本地模拟预览（Mock）测试。
> - **需要使用者自行测试、排查并按目标固件环境进行适配**（包括不同 OpenWrt / ImmortalWrt 小版本的 LuCI 模板细节差异，以及 OpenClash、Nikki、PassWall、HomeProxy、QModem 等第三方插件的自定义 DOM/CSS 覆盖）。
> - **安装前请务必确保 SSH 登录可用，并提前备份 `/etc/config/luci`**。不建议在没有 SSH 兜底的远程生产设备上直接安装试用。

**U30Air** 是一套轻量、纯离线、零外网 CDN 依赖的深色玻璃拟态 Web 管理主题，视觉源自 U30Air 控制台面板，面向 **OpenWrt / ImmortalWrt 23.05 / 24.10+（ucode LuCI）**。同时附带一套完整 **11 页静态交互预览包**，方便没有路由器时在本地浏览器查看整体视觉与布局参考。

本仓库**仅包含纯前端 LuCI 主题样式、模板与静态模拟演示**，不涉及任何底层系统、固件、账号密码、个人数据或路由器业务后端，也不绑定特定硬件设备。

---

## 紧急回退方案（SSH 一键恢复默认主题）

若切换主题后出现页面错位、白屏、菜单无法点击或样式异常，请通过 **SSH** 登录路由器并执行以下命令恢复系统默认的 `bootstrap` 主题：

```sh
uci set luci.main.mediaurlbase='/luci-static/bootstrap'
uci commit luci
rm -rf /tmp/luci-indexcache /tmp/luci-modulecache/
```

执行后在浏览器中执行强制刷新（`Ctrl+F5` 或无痕窗口打开）即可恢复正常。

---

## 仓库目录结构

```text
luci-theme-u30air/
├── luci-theme-u30air/                         # OpenWrt LuCI 主题源码（含 SDK Makefile 与 install.sh）
│   ├── Makefile
│   ├── install.sh                             # 兼容 opkg (23.05/24.10) 与 apk (25.x)
│   ├── root/etc/uci-defaults/30_luci-theme-u30air
│   ├── ucode/template/themes/u30air/          # header.ut / footer.ut / sysauth.ut
│   └── htdocs/luci-static/
│       ├── u30air/                            # cascade.css / logo.svg / favicon.svg
│       └── resources/menu-u30air.js
├── packages/
│   └── luci-theme-u30air_1.0.0-1_all.ipk      # 离线打包的测试版 .ipk（未经实机安装验证）
├── preview/                                   # 离线本地预览（零外部依赖，纯前端 Mock 数据）
│   ├── start_preview.py                       # 一键启动本地预览服务
│   ├── luci-preview.html                      # OpenWrt LuCI 主题预览（直接加载 cascade.css）
│   ├── index.html                             # 11 页完整深色玻璃面板演示（Mock 数据）
│   └── mock-api.js / app.css / app.js / panels/ / modules/
├── LICENSE                                    # Apache License 2.0
└── README.md
```

> **提示**：`preview/index.html` 的 11 个页面（概览、移动网络、eSIM/VoWiFi、短信、AT 终端、流量统计、Wi-Fi、VPN、电源与 CPU、系统、备份）**仅用于纯前端视觉演示和二次开发 UI 参考**，所有数据均来自浏览器内存模拟（`mock-api.js`），主题本身不会给 OpenWrt 新增这些功能后端。

---

## 安装方式（测试前请先备份 `/etc/config/luci`）

```sh
# 建议先备份现有 LuCI 配置
cp /etc/config/luci /etc/config/luci.bak
```

### 方式一：上传 `.ipk` 安装（OpenWrt / ImmortalWrt 23.05 / 24.10）

1. 在 LuCI 后台进入 **系统 → 软件包 → 上传软件包**，选择 `packages/luci-theme-u30air_1.0.0-1_all.ipk`；
2. 或者通过 SCP 上传到路由器 `/tmp/` 后执行：

```sh
opkg install /tmp/luci-theme-u30air_1.0.0-1_all.ipk
rm -f /tmp/luci-theme-u30air_1.0.0-1_all.ipk
```

### 方式二：使用 `install.sh`（同时兼容 opkg 与 OpenWrt 25.x apk）

将 `luci-theme-u30air/` 目录上传至路由器 `/tmp/luci-theme-u30air/` 后执行：

```sh
sh /tmp/luci-theme-u30air/install.sh
# 默认不强制切换当前主题；如需安装后立即设为默认主题，可加上 --activate：
# sh /tmp/luci-theme-u30air/install.sh --activate
```

### 方式三：集成进 OpenWrt SDK / ImageBuilder 源码编译

将 `luci-theme-u30air/` 放入源码树的 `package/luci/themes/luci-theme-u30air`（或 Feeds 的 `themes/` 目录），执行：

```sh
make menuconfig   # 选择 LuCI -> Themes -> luci-theme-u30air
make package/luci-theme-u30air/compile V=s
```

---

## 启用与安全卸载

### 切换启用主题

安装脚本**不会强制覆盖你当前的默认主题**，请确认 SSH 可用后手动切换：

- **网页操作**：`系统 → 系统 → 语言和界面 → 主题` 选择 **`U30Air`**，点击「保存并应用」。
- **命令行操作**：

```sh
uci set luci.main.mediaurlbase='/luci-static/u30air'
uci commit luci
rm -rf /tmp/luci-indexcache /tmp/luci-modulecache/
```

### 安全卸载

卸载脚本会在当前激活主题为 `U30Air` 时自动回退到 `bootstrap` 并清理 LuCI 缓存：

```sh
# 若通过 .ipk 安装：
opkg remove luci-theme-u30air

# 若通过 install.sh 安装：
sh /tmp/luci-theme-u30air/install.sh --uninstall
```

---

## 无需路由器，本地预览效果

进入仓库根目录后运行（仅需 Python 3，无需安装任何第三方依赖）：

```bash
python preview/start_preview.py
```

- **OpenWrt LuCI 主题预览**：`http://127.0.0.1:8090/luci-preview.html`  
  直接加载安装包内的 `cascade.css`，可交互体验双层玻璃顶栏、下拉菜单、子标签、`.cbi-dropdown` 深色自定义下拉框、UCI 变更弹窗、移动端抽屉/卡片表格及 `sysauth.ut` 登录页。
- **11 页完整交互演示**：`http://127.0.0.1:8090/index.html`  
  通过 `mock-api.js` 模拟数据浏览全部 11 个页面的深色玻璃拟态设计风格，右上角带 `LuCI 预览 ↗` 按钮可随时互跳。

---

## 使用者自行适配指引

由于不同厂商固件与第三方 LuCI 插件的 DOM 结构和内联样式差异较大，实际使用时可重点关注以下适配点：

1. **自定义配色变量**：直接编辑路由器上的 `/www/luci-static/u30air/cascade.css` 顶部 `:root` 变量（修改后刷新浏览器即可生效）：
   ```css
   :root {
     --u30-bg: #0b0f19;         /* 全局背景色 */
     --u30-accent: #38bdf8;     /* 主强调色（天蓝） */
     --u30-accent-2: #06b6d4;   /* 渐变起点（青色） */
     --u30-indigo: #4f46e5;     /* 渐变终点（靛蓝） */
   }
   ```
2. **第三方插件样式适配**：部分插件（如 OpenClash、PassWall、Nikki、HomeProxy、QModem 等）自带浅色背景、硬编码文字颜色或 `iframe` 布局。可通过浏览器 F12 审查元素找到对应选择器，在 `cascade.css` 末尾追加覆盖规则。
3. **模板与菜单调试**：若在特定固件上出现顶栏菜单未展开或登录页异常，请检查 `/usr/share/ucode/luci/template/themes/u30air/`（`header.ut`、`footer.ut`、`sysauth.ut`）和 `/www/luci-static/resources/menu-u30air.js`，每次改动模板后清理缓存：
   ```sh
   rm -rf /tmp/luci-indexcache /tmp/luci-modulecache/
   ```
4. **手机端排版与滚动**：小屏卡片表格规则位于 `cascade.css` 的 `@media (max-width: 639px)` 区块，如某个插件表格列数特殊导致错位，可按对应容器类单独排除。

---

## 兼容性、贡献与开源协议

- **目标版本**：OpenWrt / ImmortalWrt **23.05 / 24.10 / 25.x**（使用 `ucode` 模板引擎的 LuCI）。
- **不支持**：旧版 OpenWrt 21.02 / 22.03 的 Lua `.htm` 模板。
- **反馈与贡献**：由于本版本未经实机安装测试，欢迎提交 **Issue** 反馈你的固件版本、截图与报错日志，或直接提交 **PR** 帮助完善跨版本和插件适配。
- **开源协议**：[Apache License 2.0](./LICENSE)。
