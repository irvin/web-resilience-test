- [x] 把會被 cloudflare challenge 的網站標示為測試錯誤 (eg., chatgpt.com, dcard.tw)
- [x] 如果清理後剩下 0 個域名，也標示為錯誤 (eg., )
- [x] 將 batch 中錯誤的網站另存一份 json 檔案
- [ ] 使用多個地區的測試來比較確認 multicast 與海內外雲端的不同狀態
- [ ] 讀取其他瀏覽器儲存下來的 HAR 檔案
- [ ] 前端測試結果頁面要能夠顯示測試錯誤
- [ ] canonical URL 與原始 URL 不同的行為
- [ ] 要確認 gtm 載入的 script 有沒有抓到（例如：sitcon.org）
- [ ] 前端測試結果頁面，如果雲端服務機器不在國內，也要先判斷為連不到
- [x] batch processing 加入平行測試
- [ ] MANUAL_IGNORABLE_DOMAINS 加入 * 的支援
- [x] Fastly 有台灣節點嗎？
- [x] 有些網站沒有 www 就會錯誤（例如：chiayi.gov.tw）
- [x] 錯誤處理：ERR_HTTP2_PROTOCOL_ERROR （例如：adobe.com）
- [ ] 測試常見的前端服務 (ref #被許多廣泛使用的 framework / service in [[重要民生服務及替代品]])
- [ ] mv checkWebsiteResilience -> checkWebsiteLocally
- [x] batch test 結束後自動更新 statistic
- [ ] 確認 Error: Error 如何修正
- [ ] 在 JSON 結果中記錄實際測試的 URL（actualTestUrl），特別是重試後使用的 URL（如 www 版本）
- [ ] 在 log 中明確記錄最終實際測試的 URL，而不只是重試時的提示

## 以瀏覽器實際連線 IP 進行端點定位

狀態：待實作。此文件只記錄改善方向，不代表目前程式或既有量測已採用此流程。

### 目的與現況

量測應優先分析使用者載入網頁時實際連到的端點，另外解析 DNS 僅作為備援。

目前 `no-global-connection-check.js` 在 `collectHARAndCanonical()` 記錄 request URL、資源類型及 response headers，接著由 `cleanHARData()` 按 hostname 去重。`getDomainIP()` 另外解析 hostname，取第一個 IPv4 位址，再交給 IPinfo、LACeS 與 RTT 流程。

另外解析取得的 IP 不保證與瀏覽器當次使用的 IP 相同，例如多個 DNS 回答、快取差異或 IPv4／IPv6 選擇不同。現有 headers 與後續定位的 IP 也可能對應不同連線。目前尚未量化這些差異對既有分類的影響。

### 實作項目

- [ ] 在每筆 response 擷取 `response.serverAddr()`，記錄實際伺服器 IP 與 port，支援 IPv4／IPv6。
- [ ] 將 request、response、hostname、URL、實際 IP 與 headers 關聯到同一筆觀測；不可只以 URL 當作唯一識別，以免重複請求或重新導向的資料互相覆蓋。
- [ ] 等待非同步位址擷取完成，再關閉瀏覽器或彙整結果。
- [ ] 將定位流程調整為可直接接收 IP；IPinfo、LACeS 與 RTT 優先使用瀏覽器實際 IP，headers 也必須來自對應的 response。
- [ ] 僅在無法取得實際 IP 時使用 DNS 解析，明確標記位址來源為「瀏覽器觀測」或「DNS 推估」。不要因實際 IP 的定位服務查詢失敗，就改查另一個 DNS IP 並當作同一端點。
- [ ] DNS 備援也失敗時保留「未知」及失敗原因，不得直接忽略，或視為沒有境外依賴。
- [ ] 記錄快取、Service Worker、請求失敗及無 response 等情況；沒有當次網路端點的資料，不應被標成已觀測到的遠端 IP。
- [ ] 延後 hostname 去重：先保留同一 hostname 的所有實際端點，完成端點分類後，再彙整成 hostname／網站層級。
- [ ] 同一 hostname 同時出現境內與境外端點時，保留混合情況；只要有保留的境外端點，網站仍有境外暴露。
- [ ] 訂定含未知端點網站的呈現方式，至少另列完整性狀態與數量，避免無境外證據被解讀成已確認全部在地。
- [ ] 檢查 LACeS、RTT 與快取是否支援 IPv6；不支援時標記該階段不可用，不得默默換成另一個 IPv4 端點。

### 結果格式與統計相容性

- [ ] 為結果格式與量測方法加入版本識別，區分舊的 DNS 推估流程與新的瀏覽器端點流程。
- [ ] 保留 request／endpoint 級證據與 hostname 級彙整，不把新增端點數直接當成新增 hostname 數。
- [ ] 檢查 `checkLocally()`、`domainDetails`、`test_results` 與輸出 TSV 的彙整邏輯。
- [ ] 檢查 `generate_statistic.js`、`asn_taiwan_ratio.js`、`rtt-statistics.js`、`export-rtt-csv.js` 等下游工具，避免同一網站／hostname 因多個 IP 被重複計數。
- [ ] 舊 JSON 缺少實際 IP 欄位時仍可讀取，但不得將原有 DNS 位址追溯標示為瀏覽器實際連線位址。

### 驗證與驗收

- [ ] 單元測試涵蓋：實際 IPv4、實際 IPv6、`serverAddr()` 回傳 null／失敗、DNS 備援失敗、同 hostname 多 IP、重複 URL、重新導向、快取／Service Worker，以及請求失敗。
- [ ] 測試 headers 與 IP 的配對，確認不會將某筆回應的 TPE 標記套用到同 hostname 的另一個境外端點。
- [ ] 在同一次小規模量測中，同時保留瀏覽器實際 IP 與獨立 DNS 解析結果，以相同分類規則比較兩種位址來源。
- [ ] 分別統計位址取得率、DNS 備援率、未知率，以及 IP、ASN、位置和網站分類的差異；這不是 anycast 比例的量測。
- [ ] 區分「位址來源改變」與「保留多端點」各自造成的分類差異，不將兩項改動混成同一個效果。
- [ ] 依試測結果決定是否全面重測；本 TODO 不代表已授權執行大批網站量測。

### 既有資料與論文

- [ ] 驗證時使用固定的量測資料版本，避免混入後續單站測試；新量測另存，不覆蓋原研究資料。
- [ ] 目前 poster／報告應如實描述既有的 DNS 解析方法，不得提前宣稱使用瀏覽器實際 IP。
- [ ] 新流程完成並驗證後，再決定是否更新方法章節與研究數據；不可只更換文字而沿用未對應的新方法數據。

### 參考與範圍

- [Playwright Response.serverAddr()](https://playwright.dev/docs/api/class-response#response-server-addr)：取得伺服器 IP 與 port，可能回傳 null。
- 這項改善處理「觀測位址是否對應實際連線」，不代表實際 IP 已能直接證明端點物理位置、完整後端可用性或斷線時的服務連續性。
- 業者統計 ASN 清單不同步是另一項問題，與本 TODO 分開處理。

## 分開維護 APAN62 APRP 場次簡報與最新版技術簡報

- [ ] 從 APAN62 APRP 場次當時的版本拆出獨立簡報，保留當時使用的數據、圖表與講稿。
- [ ] 另行維護一份最新版技術簡報，後續研究更新不覆蓋場次版本；中英文 README 分別連到兩份簡報。

## 論文連結與引用格式

- [ ] 補上論文的相關連結與建議引用格式，方便讀者查閱及引用。
