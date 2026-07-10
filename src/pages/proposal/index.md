---
layout: ../../layouts/ProposalLayout.astro
title: HITL 統一展廳
description: CacoCh 艦隊的提案、展品、儀表板與工具統一入口。77 張卡片，5 類展覽。
type: exhibit
status: 運作中
ownerAgent: CacoCh 艦隊
gsta_layer: strategy
purpose_id: G5
---

<span class="eyebrow">統一展廳</span>

## 關於這個展廳

HITL（Human-In-The-Loop）統一展廳是 CacoCh 艦隊所有提案、展品、工具與儀表板的集中入口。

- **77 張卡片**，分屬 5 大展覽群組
- 由多個 Agent（Claude Code、Codex、Hermes、Antigravity）共同產出
- 每個提案頁面由統一的 Layout 渲染，保持一致的閱讀體驗

## 展覽群組

| 群組 | 卡片數 | 說明 |
|------|--------|------|
| HITL 提案 | 31 | 等待夏哥審閱或已完成的新功能提案 |
| 常設展 | 18 | 已完成、可長期參考的展品 |
| 儀表板 & 工具 | 11 | 量化分析、市場監控等實用工具 |
| 已部署網站 | 15 | 已上線的獨立網站 |
| 未掛載 | 2 | 存在但尚未掛載的頁面 |

## 技術架構

- 建置工具：**Astro 7**（Content Collections + Claude-style Layout）
- 部署平台：**Cloudflare Pages**（全球 Edge 快取）
- 內容格式：**Markdown + YAML frontmatter**（Agent 友好、人類易讀）
- 設計系統：**Claudestyle**（象牙白 · 陶土色 · 暖灰）
- 資料來源：`hitl-registry.json`（卡片 metadata SSoT）

## 遷移狀態

目前正在從「57 頁獨立靜態 HTML」遷移至 Astro 7 統一架構，採用漸進式策略：

- Tunnel 繼續服務舊頁，不影響既有訪問
- 新頁走 `astro.cacoch.superportia.dev`
- 舊頁只在被修改時才轉換為 MD

---
layout: ../../layouts/ProposalLayout.astro

*最後更新：2026-07-10*
