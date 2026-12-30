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

`product install` 通过 npm 下载产品包。`skills install` 和 `skills update` 默认使用本地随包文件，仅指定 `--config` 时访问远端，schema 以 `remoteWhen` 标明该条件。`auth status` 请求超时返回 `REMOTE_TIMEOUT` 和退出码 8，不能据此判断需要重新登录。`cache status` 和 `cache clean --dry-run` 将早于上一分钟的查询时隙计为过期，实际清理也保留当前和上一分钟的时隙。

`jiguang-cli product versions jpush --json` 查询当前 CLI 要求的产品版本、官方最新版本和可安装版本。`jiguang-cli product install jpush --dry-run --json` 联网预检，不安装。正式安装只接受与 CLI 版本一致的产品包。若返回 `PRODUCT_VERSION_UNAVAILABLE`，请核对 `requiredVersion` 和 `latestAvailable`，等待对应版本发布，不要自动降级。

`jiguang-cli product list --fields id,installed --compact --json` 只保留所选数据字段和精简结果。执行前用 `schema` 或 `--help` 核对登录、联网、写入、配额和预览条件。失败时检查 `error.exitCode`、`retryable`、`retryAfter`、`suggestion` 和 `nextAction`。`retryAfter` 以秒计，未知时为 `null`。写操作中断后先核对状态，不自动重放。

`jiguang-cli doctor --json` 默认只读检查本机环境。加 `--credentials` 可核对本地登录记录和系统安全库中的凭据，加 `--network` 可检查官方 npm 源连通性。两项都不验证官网权限。升级中断后用 `auto-update status --json` 和 `doctor --json` 核对状态。回退前用 `upgrade --version <原版本> --dry-run --json` 检查计划，确认后再用 `--yes` 替换 `--dry-run`。Skill 可用 `skills rollback <名称> --json` 恢复保留的上一版。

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

结构化结果用 executionState 区分 not_started（未执行）、failed（已知失败）、unknown（结果待核实）和 completed（已完成）。写操作结果不明时先核对状态，不要自动重发。--fields 按已声明的输出字段校验，字段拼错时查看提示。

用 jiguang-cli guide product 逐级查看命令帮助。拼写建议不会自动执行。用 jiguang-cli batch "product list" "cache status" --json 合并本地只读查询，不能批量写入。

jiguang-cli doctor --report --json 输出本地脱敏诊断。用 jiguang-cli doctor --report ./diagnostics.json --json 导出到新文件，不覆盖已有文件。报告只展示状态、失败分类与恢复建议，不包含凭据和原始错误。

## JPush 只读诊断

以下命令均可加 `--json`。

- `jiguang-cli jpush push diagnose --preview-id <id>` 读取本机回执并给出本地知识建议。加 `--online` 后可用回执中的应用和消息 ID 或显式的 `--app <AppKey> --message <id>` 查询详情与统计。再加 `--lifecycle --rid <RID>` 才会尝试一次生命周期查询，可能消耗与官网共享的额度。受理、统计和官网链路记录均不能单独证明设备收到消息。
- `jiguang-cli jpush push check --input-json '<推送参数对象>'` 只读检查参数、平台和厂商选项，区分通过、风险、阻断和未知。`--online` 补查可核验的应用和通道配置。不会保存预览或发送，检查通过不保证送达。
- `jiguang-cli jpush sdk diagnose --project <目录> --log <日志文件>` 可只提供其中一项。加 `--online --app <AppKey>` 才会查询云配置，工程和日志留在本地。静态信息缺失或有歧义时保留未知。
- `jiguang-cli jpush push recover` 只列出本机保留的待核验推送，加 `--preview-id <id>` 查看单条状态和核验建议。没有记录不能证明未发送，结果未知时禁止自动重发。
