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
Time: 00:00–00:20｜20 seconds

About half of the websites people use in Taiwan depend on resources from outside Taiwan.
I'm Irvin Chen from the Open Culture Foundation. We promoting Open Source here in Taiwan for more than 10 years.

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
Time: 00:20–01:20｜60 seconds

This project started with the cable outages in Matsu.
Nearly all of Taiwan's international internet traffic depends on submarine cables.
In 2023, both cables connecting Matsu island broke within a week. Internet was down for fifty days.
After Matsu, engineers and civil society came together at Digital Resilience Hackathon.
One result is this community map here. Seven of fifteen cables were down in this January.
Cables break easily quite often. And we don't have Starlink here.
That made us ask: what does a cable outage really mean for people's daily lives?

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
Time: 01:20–02:35｜75 seconds

We tested 25 hundred popular websites, recorded requests data and filtered out ads.
We used IPinfo and look for cloud provider’s headers for location.
We then checked LACeS for anycast evidence, and minimum round-trip time to identify local delivery.
Finally we published the results and data and build a site, so people can look up the websites they use daily.

Let's see if NTU would still work.
They don’t depend on foreign resources, but it relies on local nodes of global cloud services.
We don't know if the cloud would still work during a large-scale international outage. So the result is “Uncertain.”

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
Time: 02:35–02:45｜10 seconds

Thanks to the APNIC Foundation for supporting this research and for this conference.
-->

---

![bg right:38% contain](img/qrcode-resilience.ocf.tw.png)

## Find us at the poster booth

- Find the research report and data at [`resilience.ocf.tw/web`](https://resilience.ocf.tw/web) →

<!--
Time: 02:45–03:00｜15 seconds

Scan the QR code for our research report and data. Please come find us at the poster booth. We'd love to hear your thoughts.
Thank you!
-->
