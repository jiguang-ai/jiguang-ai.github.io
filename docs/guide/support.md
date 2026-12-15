# 支持范围与限制

## 工程分析范围

| 输入 | 当前范围 |
| --- | --- |
| Android | Gradle Groovy/KTS、受限 settings/catalog、Manifest、Java/Kotlin 线索 |
| iOS | CocoaPods/SwiftPM、Xcode 工程、plist/entitlements、Objective-C/Swift 线索 |
| Harmony | OH JSON5、锁文件、模块与 ArkTS 线索 |
| 插件 | Flutter、React Native、Uniapp、Cordova 的声明、宿主与集成线索 |

QuickApp 与 React Native + Harmony 组合不在当前工程集成支持范围。厂商能力按实际 Android 宿主与具体规则判断，不仅根据依赖名字推断可用。

## 检查与验收

SDK 组合兼容性独立于桌面系统支持，当前保留 `unknown / SDK_COMPATIBILITY_UNVERIFIED`。macOS、Windows、Linux 可运行不代表所有移动 SDK 组合兼容。

- 默认静态诊断不构建、不连接设备，不执行 ADB，也不读取最终合并 Manifest。
- 动态 Gradle 表达式、运行时配置、签名、厂商后台与设备注册可能需要人工证据。
- 显式 build 支持范围按当前命令与目标判断；iOS 构建需要 macOS。Harmony 自动构建暂不支持。
- 静态完成、构建成功、设备注册、消息受理与设备收到是不同结论。

## 远程能力

应用与消息按当前账号、应用权限及 VIP 可见性处理。报表固定近七天；生命周期可能消耗官网额度。推送只支持单 RID 摘要确认后提交，不提供广播或批量发送。

当前业务产品为 JPush。账号返回其它产品权限字段，不代表 CLI 已实现对应产品功能。

## 分发与更新

运行时来自官方 npm 或可信同版本交付包。发行版本与发布状态以官方 npm 记录为准。支持后台更新的正式版可用 `auto-update status --json` 核对受管更新；市场 ZIP 与自动安装渠道的支持以各自正式发布说明为准，不从构建文件或仓库名称推断已经上架。
