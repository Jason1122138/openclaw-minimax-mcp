---
name: openclaw-minimax-mcp
description: MiniMax MCP tools - web search and image understanding via mcporter. 调用 MiniMax API 进行网络搜索和图片理解。
version: 1.0.0
homepage: https://github.com/minimaxaxy/minimax-coding-plan-mcp
metadata:
  {
    "openclaw":
      {
        "emoji": "🔍",
        "requires": { "bins": ["mcporter"], "env": ["MINIMAX_API_KEY"] },
        "tools": ["web_search", "understand_image"],
      },
  }
---

# openclaw-mcp

MiniMax MCP 工具集，通过 mcporter 调用 minimax-coding-plan-mcp 服务器。

## 工具

### web_search
网络搜索，调用 MiniMax API。
```bash
node {baseDir}/scripts/web_search.mjs "搜索关键词"
```

### understand_image
图片理解分析，支持本地路径或 URL。
```bash
node {baseDir}/scripts/understand_image.mjs "分析要求" "图片路径或URL"
```

## 示例

```
搜索: 杭州今日天气
图片理解: 分析这张图片的内容 https://example.com/image.jpg
```

## 依赖

- mcporter (已配置 minimax-coding-plan-mcp 服务器)
- MINIMAX_API_KEY 环境变量（已通过 mcporter 配置注入）
