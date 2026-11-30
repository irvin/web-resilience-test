---
marp: true
lang: en
theme: default
class: invert
paginate: true
size: 16:9
title: "Measuring Web Dependency Exposure under International Connectivity Disruption Scenarios - A Study of Websites Commonly Used in Taiwan"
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
</style>

<!-- _class: invert lead-slide -->

<p class="study-title">Measuring Web Dependency Exposure under International Connectivity Disruption Scenarios -<br>A Study of Websites Commonly Used in Taiwan</p>

# 49.8% of websites depended on at least one resource from outside Taiwan

<p class="byline">Irvin Chen / Open Culture Foundation</p>

![bg right:52% contain Website dependency categories: 49.8 percent foreign dependent, 39.1 percent cloud dependent, and 11.1 percent locally contained](img/overall-result.en.svg)

<!--
Time: 0:30 (30 seconds).

About half of the 2,162 homepages we analyzed loaded at least one resource from outside Taiwan. It might be a script, a font, or an image.

I'm Irvin Chen from the Open Culture Foundation. This project started with the cable outages in Matsu.

Sources (reference only, not spoken):
Research report: https://resilience.ocf.tw/web/report/en
Chart: overall-result.en.svg, based on measurements collected on 21 July 2026.
-->

---

<!-- _class: invert map-slide -->

## Why We Are Worried

- 99% of Taiwan's external traffic depends on submarine cables.
- Matsu 2023: two cables failed in one week. Internet disrupted for 50 days.
- civil society engineer start Digital Resilience Hackathon since then
- Jan 2026, community map shows 7 of 15 disrupted

<figure>
  <img src="img/map-20260103.png" alt="Original Taiwan Submarine Cable Map interface in Chinese">
  <figcaption class="source"><a href="https://smc.peering.tw/">smc.peering.tw</a>, captured 14 Jan 2026</figcaption>
</figure>

<!--
Time: 0:35 (35 seconds).

Nearly all of Taiwan's international internet traffic depends on submarine cables. In 2023, both of Matsu's cables failed within a week, disrupting internet service for about fifty days.

After Matsu, engineers and civil society came together at g0v's Digital Resilience Hackathon. The community map you see here showed seven of fifteen connections disrupted in January. That made us ask: what does a cable outage mean for the websites people use?

Sources (reference only, not spoken):
Community project and source code: https://smc.peering.tw/ and https://github.com/seadog007/smc.peering.tw
This repository's report/en.md, historical incidents section. It distinguishes six cables damaged by the 2025-26 earthquakes from the seven connections marked disrupted in this screenshot.
-->

---

## How We Tested

![bg right:42% contain NTU homepage results in the web resilience checker](img/ntu-resilience-lookup.png)

1. **Record homepage data.** Target 2,507 popular sites using Chromium on a residential fiber connection.
2. **Classify requests.** Filter out ads. Use IPinfo and cloud provider headers for location.
3. **Check for anycast.** Query LACeS for anycast evidence. Use RTT as a fallback.
4. **Open data.** We built a website where people can [look for what they use every day](https://resilience.ocf.tw/web/www.ntu.edu.tw/).

<!--
Time: 1:15 (75 seconds).

We targeted 2,507 popular websites and analyzed 2,162 homepages. We loaded them in Chromium over a residential fiber connection in New Taipei City, recorded the requests, and filtered out ads.

To locate the resources, we used IPinfo and gave explicit CDN location headers priority. For eligible cloud and CDN endpoints that still appeared to be overseas, we checked LACeS for evidence of anycast nodes in Taiwan. If that didn't resolve the location, we used a minimum round-trip time under fifteen milliseconds as evidence of local delivery.

We put the results online so anyone can look up the sites they use. Here's the NTU homepage: seven domains using local nodes of global cloud services and zero foreign connections. The checker labels that result “Uncertain.”

Sources (reference only, not spoken):
This repository's report/index.md and report/en.md, "When Submarine Cables Go Dark: Understanding and Preparing for the Risks of Taiwan's International Internet Disconnection," methods, results and limitations sections.
Cover chart: overall-result.en.svg, based on measurements collected on 21 July 2026. The combined share is calculated from site counts before rounding individual category percentages.
Research report: https://resilience.ocf.tw/web/report/
Funding: https://apnic.foundation/home/isifasia/
Example lookup: https://resilience.ocf.tw/web/www.ntu.edu.tw/
-->

---

## Many Thanks

This work was supported by the [APNIC Foundation](https://apnic.foundation/) via the [Information Society Innovation Fund (ISIF Asia)](https://apnic.foundation/home/isifasia/).

![bg left:30% contain APNIC Foundation ISIF Asia](img/apnic-foundation-isif.png)

<!--
Time: 0:10 (10 seconds).

I want to thank the APNIC Foundation and the ISIF Asia Fund for supporting this work.
-->

---

![bg right:38% contain](img/qrcode-resilience.ocf.tw.png)

## Find Us at the Poster Booth

- Find the research report and data at [`resilience.ocf.tw/web`](https://resilience.ocf.tw/web) →

<!--
Time: 0:15 (15 seconds).

Scan the QR code for the report and data. If there's a website you rely on, come find us at the poster booth and we can look it up together. Thank you.
-->
