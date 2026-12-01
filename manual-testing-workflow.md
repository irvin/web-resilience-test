# Manual testing workflow / 手動檢測流程

[English](#english) · [繁體中文](#繁體中文)

## English

### a) Critical digital services

The community collectively lists digitally important civilian services and related infrastructure.

-> [Critical digital civilian services (and alternatives)](critical-digital-services.md) (Chinese source: [`critical-digital-services.zh-TW.md`](critical-digital-services.zh-TW.md); also on [HackMD](http://g0v.hackmd.io/lmNxS58KQOm5Rf-H4SbvSw))


### b) Key factors for service resilience

- Website hosting
    - Location & API location
        - Location: domestic / abroad
        - Whether it uses anycast with domestic nodes
- Whether pages & APIs go through a CDN
    - Whether the CDN is a known provider with local presence
        - e.g. Cloudflare (TPE), Akamai
- Libraries used by the site (jQuery, Angular, Vue, etc.)
    - Whether public CDNs are used
        - Whether local presence is known
        - cdnjs (over Cloudflare)
        - jsdelivr?
    - Whether assets are served together with the site


### c) Resilience testing steps

Using a PChome product page `https://24h.pchome.com.tw/prod/DCAYAD-A900BIAMV` as an example ([test process notes](http://g0v.hackmd.io/5siiuEN1RAuFAI2H7l-phQ))

1. Enable Adblock / AdGuard first to block unnecessary elements upfront
2. Open browser devtools, disable cache, load the page
3. Switch to Network, save a [full request log as a HAR file](https://gist.github.com/irvin/8d7527636528fcb64ce2dc6b63679da3)
4. Data cleanup
    > - In VS Code, search the HAR for `"url": "(.*)"` to extract all requests
    > - Sort by hostname; keep only one entry per subdomain
    - Requests you can drop directly

        > Refer to your ad-blocker results (e.g. if uBlock blocked it, you can discard it)

        - analytics:
            - `analytics.google.com`
            - `play.google.com/log`
            - `www.google-analytics.com`
        - fb:
            - `connect.facebook.net`
            - `www.facebook.com`
        - fonts:
            - `fonts.gstatic.com`
        - ad:
            - `*.doubleclick.net`
            - `www.google.com.tw/ads`
            - `*.scupio.com`
            - `jscdn.appier.net`
        - other:
            - `www.youtube.com/embed/*`
5. Review each request under HAR entries for domestic availability
    > Using the [first entry](https://gist.github.com/irvin/8d7527636528fcb64ce2dc6b63679da3#file-24h-pchome-com-tw_archive-24-02-24-15-39-25-har-L29) `https://24h.pchome.com.tw/prod/DCAYAD-A900BIAMV` as an example

    a. Confirm resource information

        ➜  ~ ipinfo 24h.pchome.com.tw
        Core
        - IP           34.149.253.14
        - Anycast      true
        - Hostname     14.253.149.34.bc.googleusercontent.com
        - City         Kansas City
        - Region       Missouri
        - Country      United States (US)
        - Currency     USD ($)
        - Location     39.0997,-94.5786
        - Organization AS396982 Google LLC
        - Postal       64106
        - Timezone     America/Chicago

    b. Review anycast / geographic status

    b-1. If there is no anycast, use the IP’s geography and record it in the table. If the location is domestic, mark **O** under “reachable”; if abroad, mark **X**.

    b-2. If there is anycast and the geo is not domestic, check whether the service is a **known provider with Taiwan nodes**. In the example above the hostname is on GCP; compare with [Cloud platforms — IaaS](https://g0v.hackmd.io/lmNxS58KQOm5Rf-H4SbvSw#雲端平台--IaaS) and if Taiwan nodes exist, record **-** under “reachable”.

    c. Finally, score tolerance from counts of **X** and **-**. For the [PChome product page](https://g0v.hackmd.io/5siiuEN1RAuFAI2H7l-phQ) example: 7 **O** (domestic), 10 **-** (cloud, may tolerate outage), 0 **X** (non-cloud foreign nodes).

## 繁體中文

### a) 重要數位服務

社群共同列舉民生上重要的數位服務，及基礎架構相關服務。

-> [重要民生網站與數位服務（與其替代品）](http://g0v.hackmd.io/lmNxS58KQOm5Rf-H4SbvSw)


### b) 服務韌性關鍵因素

- 網站 hosting 主機
    - 所在地 & API 所在地
        - 位置：國內 / 國外
        - 是否是 anycast，且提供國內節點
- 網站頁面 & API 是否通過 CDN
    - CDN 是否是已知有落地的單位
        - 例如：cloudflare (TPE)、Akamai
- 網站使用的 library (jquery, anguler, vue... etc)
    - 是否使用公共的 CDN
        - 是否已知有落地
        - cdnjs (over cloudflare)
        - jsdelivr?
    - 是否與網站一起 serve


### c) 韌性檢測步驟

以 Pchome 產品頁 `https://24h.pchome.com.tw/prod/DCAYAD-A900BIAMV` 為例（[檢測過程紀錄](http://g0v.hackmd.io/5siiuEN1RAuFAI2H7l-phQ)）

1. 先打開 adblock / adguard，把不必要的元素都預先擋掉
2. 打開瀏覽器開發工具，停用快取，載入頁面
3. 切到 network，用 HAR 檔存下[完整的 request 紀錄](https://gist.github.com/irvin/8d7527636528fcb64ce2dc6b63679da3)
4. 資料清理
    > - vscode 搜索 HAR `"url": "(.*)"` 抓出所有的 requests
    > - 按照 hostname 排序，同一個 sub-domain 只留一條
    - 可直接丟掉的 requests 們

        > 可參考擋廣告軟體的效果（例：假設被 ublock 阻擋）就可以直接丟棄

        - analytics:
            - `analytics.google.com`
            - `play.google.com/log`
            - `www.google-analytics.com`
        - fb:
            - `connect.facebook.net`
            - `www.facebook.com`
        - 字體:
            - `fonts.gstatic.com`
        - ad:
            - `*.doubleclick.net`
            - `www.google.com.tw/ads`
            - `*.scupio.com`
            - `jscdn.appier.net`
        - 其他:
            - `www.youtube.com/embed/*`
5. 檢視 HAR entries 下的每一個 request 項目是否有境內可用性
    > 以[第一項](https://gist.github.com/irvin/8d7527636528fcb64ce2dc6b63679da3#file-24h-pchome-com-tw_archive-24-02-24-15-39-25-har-L29) `https://24h.pchome.com.tw/prod/DCAYAD-A900BIAMV` 為例

    a. 確認該資源資訊

        ➜  ~ ipinfo 24h.pchome.com.tw
        Core
        - IP           34.149.253.14
        - Anycast      true
        - Hostname     14.253.149.34.bc.googleusercontent.com
        - City         Kansas City
        - Region       Missouri
        - Country      United States (US)
        - Currency     USD ($)
        - Location     39.0997,-94.5786
        - Organization AS396982 Google LLC
        - Postal       64106
        - Timezone     America/Chicago

    b. 檢視 Anycast / 地理位置狀態

    b-1. 假設無 Anycast，則參考該 ip 的地理位置，紀錄到表格上。如位置在島內，則在「是否可及」內打 O，在島外則打 X。

    b-2. 假設有 Anycast，如果該地理位置不在島內，可檢查「該服務是否是已知有台灣節點者」，如上述範例 hostname 為GCP，對照 [雲端平台--IaaS](https://g0v.hackmd.io/lmNxS58KQOm5Rf-H4SbvSw#雲端平台--IaaS)，確認其有台灣節點，則在「是否可及」內紀錄 `-`

    c. 最終以 `X` 與 `-` 的數字評估該網頁的耐受度。以 [pchome 產品頁](https://g0v.hackmd.io/5siiuEN1RAuFAI2H7l-phQ) 為例，共 7 個 `O` 位於境內、10 個 `-` 使用雲端服務可能有耐受性，沒有任何 `X` 非雲端的境外節點。
