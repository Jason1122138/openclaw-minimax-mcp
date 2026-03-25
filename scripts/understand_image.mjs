#!/usr/bin/env node

/**
 * understand_image.mjs - MiniMax MCP 图片理解
 * 用法: node understand_image.mjs "分析要求" "图片路径或URL"
 */

const args = process.argv.slice(2);
if (args.length < 2) {
  console.error("用法: node understand_image.mjs \"分析要求\" \"图片路径或URL\"");
  process.exit(1);
}

const [prompt, imageSource] = args;

import { execSync } from "child_process";

try {
  const result = execSync(
    `mcporter call minimax-coding-plan-mcp.understand_image prompt=${JSON.stringify(prompt)} image_source=${JSON.stringify(imageSource)}`,
    {
      encoding: "utf8",
      timeout: 60000,
      maxBuffer: 10 * 1024 * 1024,
    }
  );

  console.log(result);
} catch (err) {
  console.error("图片理解失败:", err.message || err.stderr || err.stdout);
  process.exit(1);
}
