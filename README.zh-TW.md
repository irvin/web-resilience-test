# 民生數位服務韌性檢測

英文文件請見 [`README.md`](README.md)。

###### tags: digital-resilience, 數位韌性松, DigiResiTh0n

> 授權：[CC BY-NC-ND 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/)（詳見 [LICENSE](LICENSE)）
> 
> [![Colloborate on HackMD](badge.svg)](https://g0v.hackmd.io/@irvin/digital-services-resilience)
> 
> [github archive](https://github.com/irvin/digital-service-resilience)

```
在天災人禍導致「台灣對外斷網」時，希望能盡量維持正常運作的重要網路服務。
```

---

**情境：** 2023年初，馬祖的對外海纜被中國的拖網漁船/挖沙船「意外」挖斷，因而斷網長達數個月。假設此一情境發生在台灣，台灣對外網路骨幹海纜斷了八九成（甚至完全中斷），有哪些服務，是維持*基本生活品質*必要的服務，應在「只有島內網路」的狀態下維持正常運作？

**範疇：** 國民第一線會使用的「網路服務」、「手機 APP」。

> 不納入實體離線服務如 7-11 店面與捷運⋯⋯等。也不列入各消費端服務的上游相關設施（如 EC 網站的物流，我們期待該網站能與其供應鏈上下游協作，推行進一步的韌性計畫）

**目標：** 對列舉的重要民生服務進行檢測，確認其相對台灣對外斷網時的韌性狀態

**倡議：** 民生必需的服務，應備有對外網路嚴重障礙的應變計劃，並且定期進行相關的演練。

---

## 韌性檢測結果

-> 請查閱： [海纜斷掉時，網站會動嗎？](https://resilience.ocf.tw/web/)

## 研究成果

- [研究論文（PDF）](https://resilience.ocf.tw/web/paper/)
- [AINTEC 2026 研究海報](https://resilience.ocf.tw/web/paper/poster/)
- 簡報：[技術版](https://resilience.ocf.tw/web/report/slide/)、[APRIGF 2026](https://resilience.ocf.tw/web/report/slide/aprigf)、[AINTEC 2026 poster lightning talk](https://resilience.ocf.tw/web/report/slide/aintec)

## 📜 授權

本專案在 ISIF 研究專案期間（2026 年 12 月 31 日前）採用 [CC BY-NC-ND 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/)（姓名標示─非商業性─禁止改作 4.0 國際）。

2026 年 12 月 31 日後，本專案之資料與腳本將釋出至公有領域（Public Domain）。研究期間若需超出 CC BY-NC-ND 4.0 限制之使用，請聯絡 Irvin Chen（Open Culture Foundation；ORCID：[https://orcid.org/0009-0002-1059-7130](https://orcid.org/0009-0002-1059-7130)）：irvin@ocf.tw（請 cc hi@ocf.tw）。

完整條款與建議署名格式請見 [LICENSE](LICENSE)。機器可讀引用資訊見 [`CITATION.cff`](CITATION.cff)。

## 🙏 致謝

This work was supported by a grant from the [APNIC Foundation](https://apnic.foundation/) ([ROR: 01y4y6h16](https://ror.org/01y4y6h16)), via the Information Society Innovation Fund (ISIF Asia).

---

## 手動檢測流程

使用瀏覽器與 HAR 檔進行檢測的步驟，請見[手動檢測流程](manual-testing-workflow.md#繁體中文)。

## d) 自動化檢測工具

安裝、單站與批次檢測，以及產出結果的操作說明，請見[自動化檢測流程](automated-testing-workflow.md#繁體中文)。
