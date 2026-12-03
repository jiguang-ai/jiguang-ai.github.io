# 输出与错误处理

Agent 调用使用 `--json`，结合退出码与 JSON 的 `status`、`data`、`warnings`、`error` 判断结果。

## 结果包络

结构包含 `schemaVersion`、`product`、`command`、`status`、`data`、`warnings`、`meta`；失败另有 `error`。业务字段在 `data`，采集时间、查询窗口和分页等在 `meta`，具体以当前 schema 为准。

- `completed` 说明本次命令完成，不等于整个任务或设备验收通过。
- `unknown` / `unverified` 保留未知；缺字段不补零，空集不证明没有数据。
- `warnings` 可能影响字段可用性、覆盖范围或后续验证，不应忽略。
- 推送返回摘要与真正提交分别处理；登录返回等待与真正授权分别处理。

## 退出码

| 码 | 含义 |
| ---: | --- |
| 0 | 本次命令完成；仍需解释具体状态与 warnings |
| 2 | 完成但存在明确问题，如 ERROR finding 或自检失败 |
| 3 | 能力、兼容性或验证不足，或操作被明确阻断 |
| 4 | 参数、路径、包或本地状态无效 |
| 5 | 内部错误 |
| 6 | 需要登录或授权流程失效 |
| 7 | 权限不足 |
| 8 | 网络或远端响应不可验证 |
| 130 / 143 | 用户取消或进程终止 |

`doctor` 自检的 `passed / degraded / failed` 分别对应 0 / 3 / 2。`integration verify` 的 `unverified` 与 `blocked` 都不能报告验收通过。`awaiting-login` 可退出 0，但仍未登录。

## 故障处理

保留版本、命令路径、稳定错误码与脱敏复现步骤。网络失败不等于空结果；权限错误不等于安装损坏。普通只读查询可按具体错误稍后重试；推送、生命周期额度查询在结果不明时不自动重复。

分享结果前检查是否含 AppKey、RID 或业务数据；不要把凭据、原始日志、工程备份上传到公开 Issue。[常见问题](../guide/faq.md)。
