# 命令速查

命令和参数以本机安装版本的帮助与 Schema 为准。

## 发现命令

```sh
jiguang-cli --help
jiguang-cli jpush --help
jiguang-cli jpush stats get --help
jiguang-cli schema --json
jiguang-cli schema 'jpush stats get' --json
```

叶命令的 schema 描述输入、输出、读写性质与本地/远程位置。帮助与 schema 不执行业务查询或发送消息。配置、产品目录、缓存状态、自检和 Skill 位置等常用宿主命令附有可执行示例，例如 `jiguang-cli schema "product list" --json`。

## 终端和脚本输出

终端中运行 `products`、`skills list`、`skills show <skill>`、`cache status` 或 `jpush knowledge search` 可直接阅读中文结果。运行 `--help` 从命令组逐层查看用法、参数和示例。

`--json` 在终端中缩进两空格，通过管道或写入文件时使用原有的单行格式。需要保存多行 JSON 时，将 `--pretty` 紧跟在末尾的 `--json` 后面：

```sh
jiguang-cli products --json --pretty > products.json
```

## 宿主管理

| 命令 | 用途 |
| --- | --- |
| `--version` | 查看 CLI 版本 |
| `doctor --json` | 检查本地安装与能力加载 |
| `config show --json` | 查看当前配置 |
| `product list --json` | 查看产品安装状态 |
| `product install jpush --json` | 显式安装 JPush 产品 |
| `skills list --json` | 列出 Skill |
| `skills status --json` | 检查 Skill 状态 |
| `skills install jiguang-skill --json` | 补齐受管 Skill 与 Agent 入口 |
| `auth login` | 人工终端设备授权 |
| `auth login start --json` | Agent 分阶段授权入口 |
| `auth status --json` | 验证当前账号访问 |
| `auth logout --json` | 清理本地并尽力撤销远端授权 |
| `auto-update status` | 在终端查看稳定补丁策略、最近结果及暂停原因。脚本可加 `--json` |
| `auto-update disable` / `auto-update enable` | 持久关闭或恢复自动更新，CLI 和独立 Skill 共享 |
| `auto-update run --json` | 按策略检查并更新，适用于外部调度 |
| `upgrade --check --json` | 检查新版，不执行安装 |
| `upgrade --dry-run --json` | 查看升级计划 |

上表省略统一前缀 `jiguang-cli`。写操作按实际授权执行，不把命令可见当作授权。

## JPush 业务

| 命令路径 | 用途 | 前置条件 |
| --- | --- | --- |
| `jpush project detect` | 识别工程 | 显式目标目录 |
| `jpush doctor` | 工程或日志诊断 | 工程目录或单个日志 |
| `jpush integration plan` | 生成修改计划 | 目标工程与平台 |
| `jpush integration apply` | 应用精确计划 | 计划批准与写权限 |
| `jpush integration verify` | 静态或显式构建验证 | 构建需额外授权 |
| `jpush integration rollback` | 按回执回滚 | 写权限；不能覆盖后续修改 |
| `jpush apps list` / `apps get` | 应用与配置状态 | 账号及应用权限 |
| `jpush stats get` | 单消息统计 | AppKey、MSGID、账号权限 |
| `jpush messages lifecycle` | 指定设备链路 | AppKey、MSGID、RID；可能消耗额度 |
| `jpush reports push` / `users` / `api-calls` | 近七天报表 | AppKey、账号权限 |
| `jpush push send` | 单设备发送摘要与提交 | AppKey、RID；提交需精确摘要确认 |
| `jpush push receipt` | 本地单设备提交回执 | 已提交的摘要 ID |
| `jpush docs search` / `read` | 官网资料 | 无需登录；读取按帮助传参 |
| `jpush knowledge search` | 诊断知识 | 无需登录 |
| `jpush updates check` | 公开资料变化 | 在线需显式配置 |

上表为路径索引，不是可直接执行的完整参数。[快速开始](../guide/getting-started.md)与各功能页提供有界示例。不存在任意 URL / 任意 API 转发入口，不套用其它产品 CLI 的调用语法。
