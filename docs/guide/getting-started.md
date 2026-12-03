# 快速开始

Jiguang CLI 是极光命令行工具。你可以直接在终端执行，也可以通过 `jiguang-skill` 让 AI 助手选择工作流、调用工具并解释结果。当前业务能力面向 JPush。

## 1. 安装与检查

先安装 [Node.js](https://nodejs.org/) **20.19.0 或更高版本**与 npm，再运行：

```sh
npm install --global @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
jiguang-cli --version
jiguang-cli product list --json
jiguang-cli doctor --json
```

核对 JPush 为 `installed: true`。自检通过说明本地安装与能力可加载，不代表已登录或远程服务可用。全局安装会准备两个 Skill；使用 AI 助手时需重新加载。[安装方式与权限说明](./installation.md)。

## 2. 先做一次本地检查

把路径替换为自己的工程目录：

```sh
jiguang-cli jpush project detect --project /path/to/your-project --json
jiguang-cli jpush doctor --mode project --project /path/to/your-project --json
```

本地诊断无需登录，不运行工程构建脚本，不修改工程。检查 `data` 与 `warnings`；返回 `unknown` 不等于已支持，静态检查不证明设备收到消息。

## 3. 查询账号数据

需要极光账号及目标应用权限：

```sh
jiguang-cli auth login
# 在浏览器中登录、核对账号并批准授权；等待终端确认完成
jiguang-cli jpush apps list --json
```

无桌面环境使用 `jiguang-cli auth login --device`，在另一设备批准，凭据仍保存在原运行环境的系统安全库。[Agent 分阶段授权](./authentication.md#agent-分阶段授权)。

## 4. 让 AI 助手协助

确认 Skill 已安装并让 Agent 重新加载：

```sh
jiguang-cli skills list --json
```

可以这样提问：

> 使用 jiguang-skill 检查这个 Android 工程的极光推送集成，先只检查，列出问题、依据和待验证项。

> 查询这个应用最近七天的每日推送数据，区分数据缺失和零值。

工程修改、构建和单设备发送分别按具体操作确认。[Skill 管理](./skills.md) · [命令参考](../reference/commands.md)。
