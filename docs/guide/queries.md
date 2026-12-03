# 应用与消息数据

先[登录授权](./authentication.md)，确认账号对目标应用有权限。以下 `<AppKey>`、`<MSGID>`、`<RID>` 均为占位符，执行时替换为自己有权使用的值，不把尖括号原样粘贴到 Shell。

## 应用与 VIP

```sh
jiguang-cli jpush apps list --json
jiguang-cli jpush apps get --app <AppKey> --json
```

列表有分页，按返回的分页信息读取。应用详情可查看厂商通道启用状态，不返回厂商密钥。空数组、缺字段与 `unknown` 不应一律解释为没有应用、没有配置或非 VIP。

## 单消息统计

```sh
jiguang-cli jpush stats get --app <AppKey> --message <MSGID> --json
```

组合返回消息基本信息、汇总、平台/通道分组及可用折损数据。默认定位北京时间含今天的近七个自然日。较早消息可指定实际发送时间：

```sh
jiguang-cli jpush stats get --app <AppKey> --message <MSGID> --send-time '2026-12-01 10:00:00' --json
```

也可成对指定 `--start` / `--end`；不能与 `--send-time` 混用。不要将汇总、提醒和明细重复相加；缺失数据不补零，不能仅据提交回执断言设备收到。

## 指定设备生命周期

```sh
jiguang-cli jpush messages lifecycle --app <AppKey> --message <MSGID> --rid <RID> --json
```

它与聚合统计分开查询，可能消耗官网额度。当前非 VIP 应用每日 3 次，与官网共享应用额度；返回的 `quota.remaining` 为此次成功后的剩余次数，0 仍可表示此次查询成功。

超时或结果不明可能已消耗额度，不自动重试或轮询。链路时间可能是通道受理时间兜底，失败事件也可能带时间，不能据此断言展示或点击。空记录也不证明未发送。

## 近七天报表

```sh
jiguang-cli jpush reports push --app <AppKey> --json
jiguang-cli jpush reports users --app <AppKey> --json
jiguang-cli jpush reports api-calls --app <AppKey> --json
```

三类报表固定近七天，不接受任意时间参数。实际窗口见 `meta.queryContext.window`，今天截至采集时刻。每日指标按接口原值解释，不自行累计成没有定义的总值。

具体字段以当前命令的 `schema` 为准。[输出与错误处理](../reference/output.md)。
