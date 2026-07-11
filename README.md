# 小马动态演示引擎 · 远程客户端

这是小马动态演示引擎的公开远程客户端。它让 Codex、Claude Code、Gemini CLI 和 Cursor 通过受保护的 MCP 服务生成中文优先或同等质量的中英双语动态 HTML 演示网站。

远程 MCP 地址：`https://mcp.framepony.cn/mcp`

本仓库只包含 Agent Skill、精简参考资料和客户端配置模板，不包含编译器、MCP 服务端、动效运行时、287 份历史资产、完整目录、媒体或访问凭证。

## 使用前需要

1. 一个支持远程 HTTP MCP 的 AI 客户端。
2. 由服务所有者通过私密渠道提供的独立 Bearer Token。
3. 将 Token 保存在环境变量 `XIAOMA_HTTP_BEARER_TOKEN` 中。

不要把 Token 写进提示词、GitHub、DeckSpec、URL、截图或共享聊天。

```bash
export XIAOMA_HTTP_BEARER_TOKEN='<private-token>'
```

## 最简单的安装方式

把下面这句话连同本仓库地址发给你的 AI：

> 安装这个仓库里的 `client/skills/xiaoma-motion-deck` Skill，合并与我的客户端匹配的 MCP 配置模板，不要覆盖现有配置；Bearer Token 只从环境变量 `XIAOMA_HTTP_BEARER_TOKEN` 读取。安装后调用 `search_compositions` 验证连接。

macOS 或 Linux 也可以先安装 Skill：

```bash
git clone https://github.com/harrymarin/xiaoma-motion-deck-remote-client.git
cd xiaoma-motion-deck-remote-client
./install.sh codex
```

将 `codex` 替换为 `claude`、`gemini` 或 `cursor`。脚本只复制 Skill，不会修改或覆盖你的 MCP 配置；随后按照脚本输出合并 `client/configs/` 中对应的模板。

## 客户端位置

| 客户端 | Skill 目标目录 | MCP 配置模板 |
|---|---|---|
| Codex | `${CODEX_HOME:-~/.codex}/skills/xiaoma-motion-deck` | `client/configs/codex.config.toml` |
| Claude Code | `~/.claude/skills/xiaoma-motion-deck` | `client/configs/claude.mcp.json` |
| Gemini CLI | `~/.gemini/skills/xiaoma-motion-deck` | `client/configs/gemini.settings.template.json` |
| Cursor | `~/.cursor/skills/xiaoma-motion-deck` | `client/configs/cursor.mcp.json` |

只合并 `xiaoma-motion-deck` 条目，不要用模板覆盖整个用户配置文件。

## 验证

安装后启动一个新 AI 任务，调用：

1. `search_art_directions`：品牌设为 `Google`，排除 `glass` 和 `cyberpunk`。
2. `search_compositions`：semantic type 设为 `statement`。

必须返回服务器提供的结构化结果，而不是模型模拟的答案。随后可要求：

> 使用小马动态演示引擎，为我的内容提出三套视觉导演方案；我选择后再构建，并且只有浏览器 QA 达到 0 error 才交付。

## 安全边界

- GitHub 公开的是远程客户端，不是核心引擎源码。
- 服务端只接受注册并通过质检的构图、动效与视觉世界。
- 构建在服务器执行，结果通过带时效、需要授权的地址下载。
- 每位使用者仍需获得有效 Token；公开仓库链接本身不代表服务授权。
- 每个 Token 可被单独撤销；不同 Token 的 MCP 会话和构建产物彼此隔离。
- 发现 Token 泄漏时应立即联系服务所有者撤销并更换。

完整客户端内容和校验文件位于 [`client/`](client/)。

---

## English

This public repository contains only the Xiaoma Motion Deck remote Agent Skill and MCP client templates. The compiler, server, runtime, catalogs, source assets, media, and credentials remain private. Install the Skill, merge the matching MCP template, and obtain a Bearer token from the service owner through a separate trusted channel.
