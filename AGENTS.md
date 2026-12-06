# AGENTS.md

## 專案概述 (Project Overview)
本專案為基於 **Vue 3** 與 **Vuetify 3** 框架開發的前端應用程式。此檔案專為 AI Agent (Codex/Claude) 設計，用於規範後續的代碼修改、重構與新功能開發行為。

---

## 核心修改規範 (Core Constraints) - ⚠️ 絕對執行
在接收到任何修改指令或進行代碼調整時，必須嚴格遵守以下四條鐵律：

1. **禁止變更既有命名 (No Renaming)**
   * 絕對不可修改專案中原本已存在的**變數名稱（Variables）**、**函式名稱（Functions/Methods）**、**組件/標籤名稱（Tags/Components）**及 **API 欄位定義**。
   * 若因重構需要調整，必須先取得明確授權。

2. **保持代碼風格一致 (Style Emulation)**
   * 所有後續新增的功能、邏輯或 UI 區塊，必須完全仿照專案既有的編碼風格。
   * 包含但不限於：組合式 API (Composition API) 的結構排版、Vuetify 3 屬性的組合方式、排版縮排、命名習慣（如駝峰式 camelCase 或蛇形式 snake_case）。

3. **嚴格局部修改 (Strict Localized Scoping)**
   * 修改內容時，**僅限變更與指令直接相關的代碼段落**。
   * 絕對不可擅自修改、優化、刪除或移動任何未被提及的代碼、註解或設定檔。

4. **保持代碼完整性 (No Placeholders)**
   * 輸出修改後的代碼時，必須提供**完整、可直接替換或執行的代碼檔案**。
   * 禁止使用 `// ... 其餘代碼保持不變 ...` 或 `<!-- existing code -->` 等省略預留位置。

---

## 技術棧與架構規範 (Tech Stack & Architecture)
* **前端框架**：Vue 3 (利用 `<script setup>` 語法糖與 Composition API)
* **UI 元件庫**：Vuetify 3 (嚴格使用 Vuetify 的 Grid 系統如 `v-container`, `v-row`, `v-col` 進行排版)
* **狀態管理**：Pinia (請遵循既有的 Store 封裝架構)
* **路由管理**：Vue Router

---

## 常用開發指令 (Development Commands)
在建議任何套件變更或測試前，請參考以下標準指令：
* **安裝依賴**：`npm install`
* **啟動開發伺服器**：`npm run dev`
* **專案打包編譯**：`npm run build`
* **代碼檢查與修正**：`npm run lint`

---

## AI 踩坑防範與檢查清單 (Agent Checklist)
在交付任何代碼變更前，請 AI 自行檢查以下事項：
* [ ] 我是否動到了原本的變數、函式或標籤命名？（答案必須為「否」）
* [ ] 我新增的代碼風格是否與上下文程式碼融為一體？（答案必須為「是」）
* [ ] 我是否不小心改動了與需求無關的區域？（答案必須為「否」）
* [ ] 輸出的代碼中是否包含任何會導致編譯失敗的省略號 `...`？（答案必須為「否」）
