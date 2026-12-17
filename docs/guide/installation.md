# 安装与环境

## 环境要求

| 项目 | 要求 |
| --- | --- |
| 系统 | macOS、Windows、Linux |
| 运行时 | Node.js ≥20.19.0 与 npm |
| 网络 | 安装时可访问官方 npm；远程功能可访问极光服务 |
| 用户目录 | `~/.jiguang-cli/` 可读写；Agent Skill 目录可按需连接 |
| 登录 | 原运行环境的系统安全凭据库可用；网页登录可在另一设备完成 |

```sh
node --version
npm --version
```

发行版本与发布状态以官方 npm 记录为准；带预发布标识的版本不应视为稳定正式版。

## 全局安装

```sh
npm install --global @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
```

CLI 提供宿主、授权与管理功能，JPush 产品包提供业务能力。两个包使用同一配套版本。

包或版本不存在时停止并核对官方记录，不自动改源或降级。保留正常安装脚本；安装会准备内置 Skill。权限不足时使用下方专用目录方式，不直接提权覆盖系统目录。

## 项目本地安装

在一个新的专用目录中运行，不修改业务工程依赖：

```sh
mkdir jiguang-cli-local
cd jiguang-cli-local
npm init -y
npm install @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
```

macOS / Linux：

```sh
./node_modules/.bin/jiguang-cli --version
```

Windows PowerShell / CMD：

```powershell
.\node_modules\.bin\jiguang-cli.cmd --version
```

后续命令均使用这个本地入口；从其它目录调用时使用绝对路径。项目本地安装仅改变 npm 包位置，用户状态与 Skill 仍位于 `~/.jiguang-cli/`，需要相应权限。 本地版本更新使用原专用目录的 npm 命令，详见[按原安装方式更新](./maintenance.md#按原安装方式更新)。

## 验证安装

```sh
jiguang-cli --version
jiguang-cli --help
jiguang-cli product list --json
jiguang-cli skills list --json
jiguang-cli doctor --json
```

JPush 任务要求产品为 `installed: true`；Skill 列表应包含 `jiguang-cli` 与 `jiguang-skill`。自检的 `passed` 只证明本地安装与模块加载，账号授权和远程调用另行核验。安装结束后重新加载 Agent。

找不到命令时重新打开终端，检查全局命令目录是否在 PATH。用 `npm prefix --global` 查看原安装位置。[常见问题](./faq.md)。

Windows 首次安装如提示 `acl-start-timeout`，表示本机权限检查进程未在启动期限内就绪。`acl-request-timeout` 表示该进程已就绪，但权限检查没有及时返回。可在原安装位置重试并保留错误码。
