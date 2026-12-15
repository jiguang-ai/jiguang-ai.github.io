# 升级与卸载

## 按原安装方式更新

| 当前安装方式 | 更新入口 | 验证与恢复 |
| --- | --- | --- |
| 全局 npm | `jiguang-cli upgrade --check --json` → `jiguang-cli upgrade --dry-run --json` → 确认后执行 `jiguang-cli upgrade` | 核对返回的安装目录和配套包。部分失败时先看 `completedGroups` 和 `observedGroups`，按回读结果使用原版本或可信交付包恢复。 |
| 项目本地 npm | 回到原专用目录，使用下方本地 npm 命令 | 用原 `node_modules/.bin/jiguang-cli` 入口验证；Windows 使用 `.cmd`。需要回退时在同一目录重装成套原版本。项目本地安装按原 npm 路径更新，整套升级仅面向已确认的全局布局。 |
| CLI 受管产品 | 使用原宿主入口。全局宿主的整套升级计划会列出已存在的受管产品；项目宿主按原 npm 路径更新后，用 `product install jpush --json` 装入匹配版本 | 用宿主执行 `product list --json` 和 `doctor --json`。失败时先核对受管目录实际状态；避免用同层全局包掩盖受管版本问题。 |
| 独立 Skill 或其私有运行时 | 使用原 Skill 的 `runtime.mjs upgrade --check`，按返回计划确认后更新 | 重新加载 Skill 后运行其 `runtime.mjs check`。若中断导致原入口缺失，使用计划中的 `recoveryProgram` 和 `recoveryReceipt`。 |
| 应用市场 Skill | 从原市场更新 | 更新后重新加载平台 Skill，再检查实际版本与运行时。恢复按原市场渠道办理。 |

全局安装也可沿原 npm 路径更新两个配套包：

```sh
npm install --global @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
```

项目本地安装在原专用目录运行：

```sh
npm install @jiguang_organization/cli @jiguang_organization/product-jpush --registry=https://registry.npmjs.org/
```

安装后以同一个实际入口核对 `--version`、`product list --json`、`skills list --json` 和 `doctor --json`，再重新加载 Agent。回退时替换为已验证的相同配套版本或原交付包，保留账号与 `~/.jiguang-cli/` 配置。手动回退后可用 `auto-update status --json` 核对更新策略。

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

正式版默认在在线业务成功后投递后台任务，业务不等待版本查询或安装。后台准备同一主次版本的稳定补丁，在可安全切换时生效。已开始的业务继续使用原版本，独立目录会等现有调用结束后切换。全局 npm 的原始入口保留，CLI 和 MCP 命令随后从当前用户的已验证版本目录运行。直接导入 npm 包及 npm 的版本清单仍对应物理安装。目标补丁需支持版本目录启动。已运行的 MCP 会话继续使用原版本，新会话使用已切换的版本。另有单独受管产品的全局安装可从状态查看手动更新提示。运行 `jiguang-cli auto-update disable` 关闭，`enable` 恢复，`status --json` 查看上次结果。独立 Skill 可通过 `runtime.mjs auto-update` 管理同一策略。市场和只读来源通过原渠道升级。

自动更新遇到临时网络故障时，`auto-update status` 可查看上次检查原因和下次重试时间。自动检查退避一分钟。检测到本地修改时，请先备份修改并恢复原渠道的文件，再执行 `auto-update enable`。旧版空锁会提示核对安装状态，确认原操作结束后可执行 `auto-update enable`、`auto-update run` 恢复。
