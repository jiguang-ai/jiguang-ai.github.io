---
layout: home
hero:
  name: 极光 AI 工具
  text: 极光 AI 产品工具集
  tagline: 提供开发、集成与运营相关的 AI 产品和工具。探索当前产品，查阅官方指南，选择适合你的工具。
  actions:
    - theme: brand
      text: 快速开始
      link: /guide/getting-started
    - theme: alt
      text: 连接 AI 助手
      link: /guide/skills
features:
  - title: 先检查，再修改
    details: 读取指定工程或日志，展示问题与证据；工程修改先生成计划，再批准应用。
    link: /guide/diagnostics
  - title: 查询有权数据
    details: 通过浏览器批准账号授权，查看应用、VIP、消息统计与近七天报表。
    link: /guide/queries
  - title: 单设备验证
    details: 生成发送摘要，明确确认后提交一次；提交结果与设备送达分别核验。
    link: /guide/push
---

## 当前产品

[Jiguang CLI Skill](https://github.com/jiguang-ai/jiguang-cli) 提供工具安装、登录授权、升级与产品包管理说明；[Jiguang Skill](https://github.com/jiguang-ai/jiguang-skill) 提供 JPush SDK 集成诊断、官方资料查询和推送数据工作流。

## 从安装开始

需要 Node.js **20.19.0+** 与 npm。支持 macOS、Windows、Linux。

```sh
npm install --global @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
jiguang-cli doctor --json
```

当前文档对应 **0.1.2-beta.2**（预发布版本）。CLI 与 JPush 产品包按同一配套版本安装。[查看完整步骤 →](/guide/getting-started)

## 选择你的使用方式

**在终端操作**：通过 `--help` 发现命令，通过 `--json` 获取结构化结果。[查看命令速查 →](/reference/commands)

**让 AI 助手协助**：安装会准备 `jiguang-cli` 与 `jiguang-skill`。重新加载受支持的 Agent 后，用自然语言说明工程、应用或消息目标。[了解 Skill →](/guide/skills)

静态检查完成不代表设备运行通过；消息提交成功不代表送达。使用前可查阅[支持范围](/guide/support)与[隐私说明](/guide/privacy)。

## 官方入口

[Jiguang CLI Skill](https://github.com/jiguang-ai/jiguang-cli) 负责工具安装、登录与维护；[Jiguang Skill](https://github.com/jiguang-ai/jiguang-skill) 负责 JPush 业务工作流。

[极光开发者文档](https://docs.jiguang.cn/jpush) · [极光官网](https://www.jiguang.cn/) · [极光官方开源入口](https://github.com/jpush)
