# 常见问题

## 找不到 jiguang-cli

重新打开终端，检查 Node.js、npm 与原安装位置：`npm prefix --global`。本地安装使用原目录下的 `node_modules/.bin` 入口。不要用另一份全局命令的版本输出证明本地包已更新。

## CLI 已装，但 JPush 不可用

查看 `product list --json`。JPush 产品包独立于 CLI，核对两个包版本一致并按[安装说明](./installation.md)补齐。`PRODUCT_NOT_INSTALLED` 不应解释为没有应用数据。

## 自检通过，为什么查询仍失败

`doctor` 只检查安装与本地能力，系统安全库模块可加载不代表已解锁或已登录。账号和远程服务分别验证；按错误码检查[登录授权](./authentication.md)或应用权限。

## Agent 没有加载 Skill

查看 `skills status --json` 和 `skills location jiguang-skill --json`；需要时按授权执行 `skills install`，然后重新加载 Agent。`AGENT_SKILL_LINK_SKIPPED` 表示目录冲突等情况，不要删除其它来源的同名内容。

## Skill 报权限或状态错误

`PACKAGE_PERMISSION_DENIED` 先按返回的访问类别、操作和目标核对目录及会话权限；它不能单独区分系统权限与 Agent 会话限制。`PACKAGE_STATE_INVALID` 按 `data.reason` 核对元数据、内容、来源或兼容性。保留错误，不直接清空缓存或提权。

## 无桌面 Linux / Docker 如何登录

使用 `auth login --device` 在另一设备批准。原运行环境仍需可用、已解锁的 Secret Service 和同用户 D-Bus 会话；仅安装相关软件不代表密钥集合已准备好。不以明文文件替代系统安全库。

## 显示 unknown，是否说明不支持

不一定。它表示当前证据不足或兼容性未核验，不能解释为已支持，也不应直接解释为失败。查看 warnings 与[支持限制](./support.md)，补对应构建或设备证据。

## 消息提交成功，设备为什么没收到

提交回执只证明该提交阶段结果，需继续核对应用、RID、平台、通道、通知权限和设备日志。待审核不代表已发送。响应不明时不要自动重发；生命周期查询也可能消耗额度。

## 如何反馈问题

在 [CLI Issues](https://github.com/jiguang-ai/jiguang-cli/issues) 或 [Skill Issues](https://github.com/jiguang-ai/jiguang-skill/issues) 提供版本、系统、命令路径、稳定错误码与脱敏步骤。不要提交凭据、原始日志、工程备份或完整用户状态目录。
