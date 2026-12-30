# 官方文档与知识

公开资料查询无需极光账号。查询内容以实际返回的来源、采集时间和适用条件为准。

## 搜索官网文档

```sh
jiguang-cli jpush docs search --query 'Android 集成' --json
jiguang-cli jpush docs read --help
```

从搜索结果选取官方链接，再按当前读取命令帮助查看正文；有分页时使用返回的 `nextOffset`。官网 404 表示文档未找到，偏移越界表示参数问题，不应反复当作服务故障重试。

## 查诊断知识

```sh
jiguang-cli jpush knowledge search --query '推送成功但设备没有收到' --platform android --limit 5 --json
```

知识命中是候选依据，不代表根因已经确认。检查所需证据、适用平台、建议和限制。需要完全离线时先查该命令帮助并选择 `local` 模式；在线或部分 `auto` 查询会向官方搜索发送脱敏关键词，不应输入秘密。

在只能读取极光状态目录的 Codex 会话中，如果已安装并通过校验的私有运行时可用，可以通过极光 Skill 执行 `jpush knowledge search --mode local` 和 `jpush knowledge status`。将 `--json --pretty` 放在命令末尾可输出多行 JSON。若返回 `SETUP_STATE_NOT_WRITABLE`，以错误中的 `requiredDirectory` 核对需要写入的目录。

通过受信配置更新知识包时，若遇到 `KNOWLEDGE_PACK_INVALID`，可查看 `error.message`，区分缺少或无效的信任配置、签名失败和本地缓存损坏。

## 版本与公开变更

```sh
jiguang-cli jpush updates check --offline --json
jiguang-cli jpush updates check --help
```

离线结果只说明随包或本地来源状态，不代表刚查询了最新发布。在线检查需要显式配置，缓存按需授权。让 AI 查询某平台 JPush / JCore 版本时，需区分官方公告、安装坐标和实际发布证据，不根据工具自身版本推断 SDK 版本。

[极光 JPush 开发文档](https://docs.jiguang.cn/jpush)为公开资料入口。
