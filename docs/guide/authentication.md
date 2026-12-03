# 登录授权

本地工程与日志诊断、公开文档检索无需登录。应用、消息与报表查询，以及单设备推送需要极光账号授权和对应应用权限。

## 人工终端登录

```sh
jiguang-cli auth login
```

在普通浏览器登录官网，核对账号、短码与授权内容，明确批准后回到终端等待结果。已有有效网页登录可复用。最终以原终端成功领取并保存授权为准，网页显示批准不等于终端登录已完成。

远程服务器或无桌面环境：

```sh
jiguang-cli auth login --device
```

在日常设备打开终端给出的完整网址，核对短码并批准。原终端保持运行，系统安全凭据库仍需在原运行环境可用。

## Agent 分阶段授权

```sh
jiguang-cli auth login start --json
# 用户打开返回的 data.url，并在网页中批准
jiguang-cli auth login status --flow <flowId> --json
jiguang-cli auth login complete --flow <flowId> --json
jiguang-cli auth status --json
```

`<flowId>` 使用同一次 `start` 返回的值。等待期间复用同一流程，不重复 `start`。`awaiting-login` 仅表示仍在等待，不能报告已登录；按返回的 `nextPollAt` 继续检查。拒绝、取消或过期后停止，由用户决定是否重新开始。

`login status --flow` 只看本地流程；`auth status` 才验证当前账号访问。不要在对话中提供密码、Cookie 或 token。

## 凭据与有效期

凭据存入系统安全库，不回退明文文件。访问凭据最长 2 小时，刷新凭据最长 30 天，按需续期，总授权期限不超过批准后的 90 天；过期或撤销后需重新授权。登录不会增加账号原本没有的应用、平台或发送权限。

## 退出

```sh
jiguang-cli auth logout --json
```

先清理本地授权，再尽力撤销远端授权。断网时可能仅确认本地已清理，远端撤销仍待核验。CLI 退出不清理普通浏览器 Cookie，网页登录退出也不等同撤销 CLI 设备授权。

系统安全库不可用时，按具体环境检查原生模块和用户会话。Linux / 容器还需可用且已解锁的 Secret Service；单独安装 D-Bus 不代表可保存凭据。[故障处理](./faq.md)。
