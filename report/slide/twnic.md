---
marp: true
lang: en
theme: default
class: invert
paginate: true
size: 16:9
title: "看不見的斷點：臺灣網站境外依賴檢測與日韓韌性比較"
author: "Irvin Chen"
date: "2026-10"
---

<style>
section h1,
section h2 {
  color: #ff9ed1;
}

section.lead-slide h1 {
  font-size: 1.25em;
  line-height: 1.35;
  margin-bottom: 0;
}

section.lead-slide .study-title {
  font-size: 0.68em;
  line-height: 1.3;
  margin: 0 0 0.75em;
}

section.lead-slide .byline {
  font-size: 0.8em;
  margin-top: 0;
}

section.matsu-slide,
section.map-slide {
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  column-gap: 1.25rem;
  align-items: center;
}

section.matsu-slide {
  grid-template-columns: 52% 1fr;
}

section.map-slide {
  grid-template-columns: 40% 1fr;
}

section.matsu-slide h2,
section.map-slide h2 {
  grid-column: 1 / -1;
}

section.matsu-slide > p:has(> img:only-child),
section.map-slide > ul {
  grid-column: 1;
  grid-row: 2;
  margin: 0;
}

section.matsu-slide > p:has(> img:only-child) > img,
section.map-slide > figure > img {
  display: block;
  width: 100%;
}

section.matsu-slide > ul {
  grid-column: 2;
  grid-row: 2 / 4;
  margin: 0;
  font-size: 0.9em;
}

section .source {
  font-size: 0.62em;
  line-height: 1.4;
  color: #b7b7b7;
}

section.matsu-slide > .source {
  grid-column: 1;
  grid-row: 3;
  margin: 0;
}

section.map-slide > ul {
  font-size: 0.9em;
}

section.map-slide > figure {
  grid-column: 2;
  grid-row: 2 / 4;
  margin: 0;
}

section.map-slide figcaption {
  margin-top: 0.4em;
  text-align: right;
}

section.result-slide > ul {
  font-size: 0.82em;
}

section.twnic-proposal {
  font-family: -apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans CJK TC", sans-serif;
}

section.twnic-proposal > h2 {
  margin-bottom: 0.6em;
}

section.twnic-cover > h1 {
  font-size: 1.65em;
  line-height: 1.32;
}

section.twnic-background > p {
  font-size: 1.22em;
  font-weight: 600;
  line-height: 1.35;
}

section.twnic-background > p.twnic-prior-project {
  font-size: 0.72em;
  font-weight: 400;
  line-height: 1.45;
  margin-top: 1.1em;
}

section.twnic-proposal > .twnic-columns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.6em;
  font-size: 0.88em;
}

section.twnic-proposal .twnic-columns h3 {
  margin: 0 0 0.7em;
  line-height: 1.35;
}

section.twnic-proposal .twnic-columns ol {
  margin: 0;
}

section.twnic-budget > h2 {
  margin-bottom: 0.3em;
}

section.twnic-budget > .budget-summary {
  margin: 0 0 0.75em;
  font-size: 0.88em;
}

section.twnic-budget table {
  display: table;
  width: 100%;
  margin: 0;
  font-size: 0.8em;
  font-variant-numeric: tabular-nums;
}

section.twnic-budget > .source {
  margin: 0.75em 0 0;
}
</style>

<!-- _class: invert twnic-proposal twnic-cover -->

# 看不見的斷點：<br>臺灣網站境外依賴檢測與日韓韌性比較

<p>財團法人開放文化基金會<br>Irvin Chen</p>

<!--
看不見的斷點：臺灣網站境外依賴檢測與日韓韌性比較

申請單位：財團法人開放文化基金會
-->

---

<!-- _class: invert twnic-proposal twnic-background -->

## 計畫背景

49.8% of websites depended on at least one resource from outside Taiwan

<p class="twnic-prior-project">前期研究：<a href="https://apnic.foundation/our-impact/whensubmarinecablesgodark/" lang="en">APNIC Foundation ISIF Asia (2025) When submarine cables go dark: Understanding and preparing for the risks of Taiwan’s international Internet disconnection</a><br>研究論文：<a href="https://resilience.ocf.tw/web/paper">resilience.ocf.tw/web/paper</a></p>

![bg right:44% contain AINTEC 2026 前期研究海報](img/aintec-poster.png)

<!--
計畫背景

顯示前期研究 poster

49.8% of websites depended on at least one resource from outside Taiwan

前期研究海報：https://resilience.ocf.tw/web/paper/poster/
-->

---

<!-- _class: invert twnic-proposal -->

## 研究問題

一、依賴程度是高還是低？是否有結構性低估？

二、風險集中在哪些產業領域？是否隨時間改變？

三、如何由網站經營者與一般使用者自行觀測？

四、境外依賴結構是台灣特有現象，還是區域共同問題？

<!--
研究問題

一、依賴程度是高還是低？是否有結構性低估？

二、風險集中在哪些產業領域？是否隨時間改變？

三、如何由網站經營者與一般使用者自行觀測？

四、境外依賴結構是台灣特有現象，還是區域共同問題？
-->

---

<!-- _class: invert twnic-proposal -->

## 研究方法

<div class="twnic-columns">
  <div>
    <h3>策略一：深化量測與分析技術，讓依賴結構可以被看見</h3>
    <ol>
      <li>擴展韌性檢測深度—檢測站內多頁</li>
      <li>建立領域與時間別比較—針對業種差異進行統計分析</li>
      <li>開發瀏覽器韌性檢測工具—上網時隨手查看當前頁面的依賴狀況</li>
    </ol>
  </div>
  <div>
    <h3>策略二：建立區域比較基準</h3>
    <ol>
      <li>蒐集鄰近多國數據，比較台日韓網站資源依賴模式差異</li>
      <li>共享研究結果與經驗，建立區域間的公民社群韌性研究網路</li>
    </ol>
  </div>
</div>

<!--
研究方法

策略一：深化量測與分析技術，讓依賴結構可以被看見

1. 擴展韌性檢測深度—檢測站內多頁
2. 建立領域與時間別比較—針對業種差異進行統計分析
3. 開發瀏覽器韌性檢測工具—上網時隨手查看當前頁面的依賴狀況

策略二：建立區域比較基準

1. 蒐集鄰近多國數據，比較台日韓網站資源依賴模式差異
2. 共享研究結果與經驗，建立區域間的公民社群韌性研究網路
-->

---

<!-- _class: invert twnic-proposal -->

## 預期研究產出

1. 改良的開源離線測試統計工具
2. 公布領域別時間別國家別網頁依賴資料集
3. 開發網站資源依賴瀏覽器檢測工具
4. 期中期末兩場成果發表及兩次跨國分享

<!--
預期研究產出

1. 改良的開源離線測試統計工具
2. 公布領域別時間別國家別網頁依賴資料集
3. 開發網站資源依賴瀏覽器檢測工具
4. 期中期末兩場成果發表及兩次跨國分享
-->

---

<!-- _class: invert twnic-proposal twnic-budget -->

## 計畫預算

| 科目（新臺幣元） | 自籌 | TWNIC 補助 | 小計 |
| :--- | ---: | ---: | ---: |
| 人事費 | 250,000 | 950,000 | 1,200,000 |
| 研究費 | 0 | 18,400 | 18,400 |
| 活動辦理費 | 0 | 359,920 | 359,920 |
| 行政管理費 | 157,832 | 0 | 157,832 |
| **合計** | **407,832** | **1,328,320** | **1,736,152** |

<!--
人事費
• 專案管理：5 人月 × 50,000 元＝250,000 元（自籌）。1 位專案管理師，在 10 個月的計畫期間負責專案管理與時程管控。
• 活動執行人力：5 人月 × 40,000 元＝200,000 元（補助）。1 位執行人力，在 10 個月的計畫期間負責行政及推廣。
• 工具開發工程師：5 人月 × 80,000 元＝400,000 元（補助）。2 位工程師各投入 2.5 個月，開發檢測工具與瀏覽器套件。
• 研究員：5 人月 × 70,000 元＝350,000 元（補助）。1 位研究員投入 5 個月，負責領域別、時間別與跨國韌性比較，以及期中、期末報告。

研究費
• 專家學者諮詢費：4 人 × 3,600 元＝14,400 元（補助）。預計訪談與諮詢至多 4 位專業人士，選定比較領域。
• 專家諮詢交通費：8 趟 × 500 元＝4,000 元（補助）。每趟計程車 500 元。

活動辦理費（期中、期末及兩場跨國分享）
• 議程設計與主持費：4 式 × 10,000 元＝40,000 元（補助）。由專業引導者設計議程並主持網站境外依賴檢測與政策建言的討論。
• 場地費：4 式 × 20,000 元＝80,000 元（補助）。
• 會議專家學者出席費：16 人 × 2,500 元＝40,000 元（補助）。每場預計邀請 4 位專家學者。
• 國內會議交通費：12 人次 × 3,660 元＝43,920 元（補助）。以 6 人各出席 2 次計，含北高高鐵來回及市區計程車（單趟 300 元）。
• 國際會議差旅費：6 人次 × 20,000 元＝120,000 元（補助）。兩場國際交流會的跨國參加者機票及住宿，限東北亞差旅。
• 會議餐點費：4 式 × 6,000 元＝24,000 元（補助）。提供與會者茶水及點心。
• 會議雜支：4 式 × 3,000 元＝12,000 元（補助）。會議文件印刷、討論工具採購或訂閱。

行政管理費：157,832 元（自籌）。執行計畫所需的辦公室水電及郵電支出。
-->

---

![bg right:38% contain](img/qrcode-resilience.ocf.tw.png)

## 目前專案資源

- 檢視研究報告、論文及網站別結果查詢 →  
  [resilience.ocf.tw/web](https://resilience.ocf.tw/web)
- 開源檢測工具與資料集 →  
  [github.com/irvin/web-resilience-test](https://github.com/irvin/web-resilience-test)

<!--
Time: 02:45–03:00｜15 seconds

Scan the QR code for our research report and data. Please come find us at the poster booth. We'd love to hear your thoughts.
Thank you!
-->
