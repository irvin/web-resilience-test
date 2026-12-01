# Digital Resilience Testing for Essential Civilian Services

For Traditional Chinese documentation, see [`README.zh-TW.md`](README.zh-TW.md).

###### tags: digital-resilience, 數位韌性松, DigiResiTh0n

> License: [CC BY-NC-ND 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/) (see [LICENSE](LICENSE))
> 
> [![Colloborate on HackMD](badge.svg)](https://g0v.hackmd.io/@irvin/digital-services-resilience)
> 
> [github archive](https://github.com/irvin/digital-service-resilience)

```
Important online services that should keep operating as normally as possible when Taiwan loses external connectivity due to natural disasters or human-caused incidents.
```

---

**Scenario:** In early 2023, outbound submarine cables to the Matsu islands were accidentally cut by Chinese trawlers/dredgers, leaving the islands offline for months. Suppose the same scenario happened in Taiwan: Taiwan’s outbound backbone submarine cables are cut by 80–90% (or completely). Which services are necessary to maintain a *basic quality of life* and should keep operating normally when only in-island connectivity remains?

**Scope:** “Online services” and “mobile apps” that citizens use on the front line.

> Physical offline services (e.g. 7-Eleven stores, MRT, etc.) are out of scope. Upstream infrastructure for consumer-facing services (e.g. e-commerce logistics) is also excluded—we expect each site to coordinate with its supply chain on further resilience plans.

**Goal:** Test the listed essential civilian services and confirm their resilience when Taiwan loses external connectivity.

**Advocacy:** Services essential to daily life should have contingency plans for severe outbound connectivity failures and should run related drills regularly.

---

## Resilience test results

-> See: [Will the site still work when submarine cables are cut?](https://resilience.ocf.tw/web/)

## Research outputs

- [Research paper (PDF)](https://resilience.ocf.tw/web/paper/)
- [AINTEC 2026 research poster](https://resilience.ocf.tw/web/paper/poster/)
- Slides: [Technical presentation](https://resilience.ocf.tw/web/report/slide/), [APRIGF 2026](https://resilience.ocf.tw/web/report/slide/aprigf), [AINTEC 2026 poster lightning talk](https://resilience.ocf.tw/web/report/slide/aintec)

## 📜 License

During the ISIF research project (through 31 December 2026), this project is licensed under [CC BY-NC-ND 4.0 International](https://creativecommons.org/licenses/by-nc-nd/4.0/) (Attribution—NonCommercial—NoDerivatives 4.0).

After 31 December 2026, project data and scripts will be released to the public domain. For uses beyond CC BY-NC-ND 4.0 during the research period, contact Irvin Chen (Open Culture Foundation; ORCID: [https://orcid.org/0009-0002-1059-7130](https://orcid.org/0009-0002-1059-7130)): irvin@ocf.tw (cc hi@ocf.tw).

Full terms and suggested attribution are in [LICENSE](LICENSE). See also [`CITATION.cff`](CITATION.cff) for machine-readable citation metadata.

## 🙏 Acknowledgments

This work was supported by a grant from the [APNIC Foundation](https://apnic.foundation/) ([ROR: 01y4y6h16](https://ror.org/01y4y6h16)), via the Information Society Innovation Fund (ISIF Asia).

---

## Manual testing workflow

See the [manual testing workflow](manual-testing-workflow.md#english) for the browser and HAR-based procedure.

## d) Automated testing tool

See the [automated testing workflow](automated-testing-workflow.md#english) for installation, single-site and batch testing, and output generation.
