# SDK 集成与诊断

## 识别工程

显式指定目标目录，避免扫描错工程：

```sh
jiguang-cli jpush project detect --project /path/to/your-project --json
```

根据 `data` 中的平台、构建系统与 `capabilities` 判断可分析范围。Android、iOS、Harmony 及受支持插件的具体边界见[支持范围](./support.md)。

## 只读诊断

```sh
jiguang-cli jpush doctor --mode project --project /path/to/your-project --json
jiguang-cli jpush doctor --mode logs --log /path/to/jpush.log --json
```

本地诊断无需账号，不写工程、不运行构建。日志必须是一个显式指定的普通文件，不搜索日志目录、不解压归档或持续监听。

按 ERROR、WARN、INFO 查看 findings 中的问题、依据与建议。`runtime-required` 需在真实构建或设备环境补充验证。静态检查不读取最终合并 Manifest，也不证明设备注册或消息送达。

## 先计划，再修改

先检查当前参数，再生成受支持声明模板的修改计划：

```sh
jiguang-cli jpush integration plan --help
jiguang-cli jpush integration plan --project /path/to/your-project --platform android --json
```

计划返回实际修改范围与待人工事项。阅读文件列表及变更后，批准精确计划哈希，再按当前 `integration apply --help` 应用。修改计划后需重新核对，不执行任意补丁。

应用和回滚需要写权限；回滚不能覆盖后续人工编辑，原配置备份可能含敏感信息，应留在本地私有目录，不上传或提交。

## 验证结果

```sh
jiguang-cli jpush integration verify --help
```

默认按静态范围核对。显式 build 会运行可信工程脚本，需要额外构建授权；临时副本不是操作系统沙箱。Harmony 自动 build 暂不支持，可在 DevEco Studio 人工构建。

| 状态 | 含义 |
| --- | --- |
| `completed` | 本次检查范围内通过 |
| `unverified` | 证据不足、解析受限或兼容性未知 |
| `blocked` | 明确配置错误或构建无法完成 |

后两者均不能报告接入验收通过；即使静态或构建完成，设备注册与消息接收仍需单独验证。
