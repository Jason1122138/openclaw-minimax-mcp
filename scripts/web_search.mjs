#!/usr/bin/env node

/**
 * web_search.mjs - MiniMax MCP 网络搜索
 * 用法: node web_search.mjs "搜索关键词"
 */

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("用法: node web_search.mjs \"搜索关键词\"");
  process.exit(1);
}

const query = args.join(" ");

import { execSync } from "child_process";

try {
  const result = execSync(
    `mcporter call minimax-coding-plan-mcp.web_search query=${JSON.stringify(query)}`,
    {
      encoding: "utf8",
      timeout: 30000,
      maxBuffer: 10 * 1024 * 1024,
    }
  );

  // 解析 JSON 输出
  const data = JSON.parse(result);
  const results = data.organic || [];

  if (results.length === 0) {
    console.log("未找到相关结果。");
    process.exit(0);
  }

  console.log(`🔍 搜索结果: "${query}"\n`);

  for (const r of results) {
    const title = r.title || "";
    const link = r.link || "";
    const snippet = r.snippet || "";
    const date = r.date || "";

    console.log(`**${title}**`);
    if (date) console.log(`📅 ${date}`);
    console.log(`🔗 ${link}`);
    if (snippet) console.log(`   ${snippet.slice(0, 200)}${snippet.length > 200 ? "..." : ""}`);
    console.log();
  }
} catch (err) {
  // 如果 mcporter 返回的是纯文本错误
  if (err.stdout) {
    try {
      const data = JSON.parse(err.stdout);
      const results = data.organic || [];
      for (const r of results) {
        console.log(`**${r.title}**`);
        console.log(`🔗 ${r.link}`);
        console.log(`   ${r.snippet || ""}\n`);
      }
      process.exit(0);
    } catch {}
  }
  console.error("搜索失败:", err.message || err.stderr || err.stdout);
  process.exit(1);
}
