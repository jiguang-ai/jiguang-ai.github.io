# 单设备验证推送

仅面向一个明确的 Registration ID（RID）做验证，不提供标签、广播或批量推送。需要已授权账号及对应应用、消息类型、平台和环境权限。

## 1. 生成摘要

先查看当前命令参数：

```sh
jiguang-cli jpush push send --help
```

再用目标 AppKey 与 RID 准备摘要：

```sh
jiguang-cli jpush push send --app <AppKey> --rid <RID> --json
```

将占位符替换为实际值。首次返回 `submission=confirmation-required`，**尚未发送**。需要自定义标题、正文、平台或消息类型时，按 `--help` 设置后重新生成摘要。

## 2. 核对并明确确认

检查摘要中的应用、RID、标题、正文、消息类型、平台、通道、APNs 环境与策略，以及缺项和风险。确认这份精确摘要后才提交：

```sh
jiguang-cli jpush push send --preview-id <摘要ID> --confirm --json
```

摘要十分钟有效。确认时不能覆盖参数；修改配置需生成新摘要并重新确认。

## 平台与通道

- 默认通知、平台 `all`，仅含 Android / iOS / Harmony，不含快应用。
- Android / Harmony 默认强制极光通道；iOS 通知默认开发 APNs，生产环境需显式指定。
- 厂商参数不自动切换通道；需按适用策略配置并核对摘要。
- Harmony 厂商通知需提供适用分类；iOS 纯自定义生产组合当前拒绝。

厂商模板、分类、权益、通道和设备条件均影响投递。CLI 校验通过不证明厂商配置或设备条件齐全。复杂参数的文件输入与互斥规则先查 `--help`，策略含义可参考[极光推送策略](https://docs.jiguang.cn/jpush/practice/push_strategy)。

## 3. 分别核验提交与设备结果

受理、待审核、送达、展示和点击是不同状态。提交成功不证明设备收到，待审核不能报告已发送。

响应丢失、超时或结果不明时，先核对官网与设备，不自动重发，也不用再次调用 send 试探。重复确认同一摘要只读取本地回执，不重新提交；当前没有远端结果回读命令。


## 查看本地提交回执

```sh
jiguang-cli jpush push receipt --preview-id <摘要ID> --json
```

该命令只读取本机提交记录，不领取摘要或重新发送。受理时可用返回的应用和消息 ID 查统计。待审请查看官网审核记录，未知时核对官网或设备，暂停重复提交。暂无本地回执可能表示未领取或记录已过期。
