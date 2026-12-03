# 升级与卸载

## 检查与升级

```sh
jiguang-cli upgrade --check --json
jiguang-cli upgrade --dry-run --json
jiguang-cli upgrade
```

先检查版本与来源，再查看计划，确认后执行。版本提醒不代表安装授权。正常升级保留账号和配置；升级后核对版本、产品和 Skill，并重新加载 Agent。

也可沿原 npm 安装方式更新两个配套包：

```sh
npm install --global @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
```

不要混装不同配套版本。本地安装则回到原专用目录，使用原本地入口验证。不要为升级清空 `~/.jiguang-cli/`。

当前不提供受管 Skill 自动更新；独立或商店来源按原分发渠道处理，不覆盖商店文件。

## 卸载

如需撤销授权，先执行：

```sh
jiguang-cli auth logout --json
jiguang-cli uninstall --help
```

只卸载指定组件，具体保留配置选项以当前帮助为准。例如卸载受管业务 Skill：

```sh
jiguang-cli uninstall skill jiguang-skill --json
```

若使用过 `product install jpush`，移除宿主前按需要先执行 `product remove jpush`。原 npm 安装的包按原方式卸载；本地安装在原目录执行，不删除其它项目或 Agent 内容。

```sh
# 原全局 npm 安装
npm uninstall --global @jiguang_organization/cli @jiguang_organization/product-jpush
```

普通 npm 卸载不等于撤销远端授权，也不保证受管 Skill 或状态已清理。按返回结果分别确认，不直接删除整个用户目录。
