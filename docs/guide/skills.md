# 产品与 Skill 管理

## 三者的关系

| 组件 | 作用 |
| --- | --- |
| Jiguang CLI | 命令执行、授权、输出、安装与管理 |
| JPush 产品包 | SDK 集成诊断、应用与消息查询、单设备推送等业务能力 |
| Jiguang Skill | 让 AI 助手按目标选择工作流、调用工具、解释结果 |

`jiguang-cli` Skill 负责工具管理；`jiguang-skill` 负责 JPush 业务。只有 Skill 文件不代表运行时或账号授权已就绪。

## 安装与检查

全局安装 CLI 会准备两个内置 Skill，并连接已存在的受支持 Agent 目录。正常安装完成后无需重复安装，先查看：

```sh
jiguang-cli product list --json
jiguang-cli skills list --json
jiguang-cli skills status --json
jiguang-cli skills show jiguang-skill --json
```

若本地安装未初始化，或后来才创建 Agent 目录，可按授权补齐：

```sh
jiguang-cli skills install jiguang-cli --json
jiguang-cli skills install jiguang-skill --json
```

安装后让 Agent 重新加载 Skill。存在同名非极光入口时不覆盖；`AGENT_SKILL_LINK_SKIPPED` 应核对原来源，不删除其它 Skill。

## 自然语言使用

- “检查这个工程的极光推送集成，先给问题和建议。”
- “查询当前账号可见的应用和 VIP 状态。”
- “分析这条消息的发送统计，说明哪些数据缺失。”
- “给这个 RID 准备一条 Android 通知，先让我确认摘要。”

应用名称不唯一时先选择目标。读取工程、修改文件、执行构建和发送消息分别按用户授权，询问参数含义不代表授权发送。

## 产品安装与移除

```sh
jiguang-cli product list --json
jiguang-cli product install jpush --json
jiguang-cli product remove jpush --json
```

产品安装会联网下载已登记版本。`remove` 只处理工具受管目录；若通过全局或邻接 npm 安装，原 npm 包仍可能存在。按原安装方式卸载，不据一次 remove 推断全部已删除。

## 升级与来源

安装新版 CLI 时按随包规则准备受管 Skill；升级后重新加载 Agent。支持后台更新的正式 CLI 会连同补丁更新已安装且仍来自官方 npm 的受管 Skill。手动卸载的 Skill 保持卸载。独立分发包或商店入口按其随包说明及原渠道管理，不用 CLI 覆盖商店目录。本仓库当前提供官方 CLI 受管安装入口，不提供市场 ZIP 下载。

[升级与卸载](./maintenance.md) · [Jiguang Skill 官方入口](https://github.com/jiguang-ai/jiguang-skill)。
