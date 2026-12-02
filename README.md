<p align="center">
  <picture>
    <source media="(max-width: 520px)" srcset="./assets/research-banner-mobile.svg">
    <source media="(prefers-color-scheme: dark)" srcset="./assets/research-banner-dark.svg">
    <img src="./assets/research-banner-light.svg" width="100%" alt="Spectre and Cache Side Channels. Bachelor research by Zyad Tajeddine at the VCA Lab, EPFL, supervised by Prof. Thomas Bourgeat. Spring 2026.">
  </picture>
</p>

# Spectre & Cache Side Channels

**Zyad Tajeddine · Bachelor research · VCA Lab, EPFL · Spring 2026**<br>
**Supervisor: Prof. Thomas Bourgeat**

[Project website](https://zyadtajeddine.github.io/spectre-cache-epfl/) · [Experimental results](https://zyadtajeddine.github.io/spectre-cache-epfl/results.html) · [Report outline](https://zyadtajeddine.github.io/spectre-cache-epfl/report.html)

## Project Overview

An experimental study of **Spectre variant 1**, cache timing, and the effect of **LFENCE**. The work separates three questions: whether cached and uncached accesses can be distinguished, whether speculative leakage is observable under a given setup, and how much the measured signal changes with a fence.

Contributions documented by the project include implementing C-based cache timing and proof-of-concept experiments, comparing results across three test configurations, and presenting the measurements and their limitations on a static project site.

## Research Motivation

Speculative execution improves performance by doing work before a branch is resolved. When a prediction is wrong, the processor discards the architectural effects. Changes to microarchitectural state, including the cache, can persist. The project studies when those changes are observable and how a hardware barrier affects the measured signal.


<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/speculation-state-dark.svg">
  <img src="./assets/speculation-state-light.svg" width="100%" alt="When instructions on a mispredicted path are squashed, architectural changes are discarded and changes to the cache can persist.">
</picture>

## Background & Computer Architecture

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cache-hierarchy-dark.svg">
  <img src="./assets/cache-hierarchy-light.svg" width="100%" alt="Schematic of the Intel Core i5-8350U used in the native Linux experiments. Each core has 32 KiB of L1 instruction cache, 32 KiB of L1 data cache, and 256 KiB of L2. The cores share 6 MiB of L3, with DRAM beyond the cache hierarchy.">
</picture>

The native Linux tests used an **Intel Core i5-8350U (Kaby Lake Refresh)**. The WSL2 results identify an Intel Core i7. The experimental focus is **bounds-check bypass (Spectre v1, CVE-2017-5753)** and its cache timing signal. The site's background also discusses **branch target injection (Spectre v2, CVE-2017-5715)**. Its label **“PoC V2”** refers to the second implementation studied. Branch target injection appears as background material.

## Methodology

| Stage | What the project compared |
| --- | --- |
| Cache timing calibration | Access times for an L1 hit and a DRAM miss |
| Isolated cache signal | Flush+Reload observations before evaluating speculation |
| Speculation and mitigation | Classic and alternative proof-of-concept implementations, then paired measurements with and without LFENCE |
| Test configurations | Ubuntu on WSL2, native Linux with mitigations active, and a native Linux lab configuration with mitigations disabled |

Comparisons combine differences in CPU or system settings. The results describe those configurations, with the contribution of individual settings unresolved.

## Experimental Results

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/cache-latency-dark.svg">
  <img src="./assets/cache-latency-light.svg" width="100%" alt="Reported cache timing. In WSL2, the L1 hit and DRAM miss values were 42 and 246 cycles. On native Linux with mitigations active, the corresponding values were 22.6 and 157.4 cycles.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/lfence-results-dark.svg">
  <img src="./assets/lfence-results-light.svg" width="100%" alt="The WSL2 fence validator reports a change from 15.35 to 0.20 correct positions out of 25 with LFENCE. The validator on native Linux with mitigations disabled reports a change from 4.40 to 0.25.">
</picture>

The LFENCE figure uses the site’s **reported validator averages**. The native validator summary and the table differ by one run in their count of residual matches. In a separate ten-run native Linux comparison with system mitigations disabled, the site reports **0 of 25 correct positions with LFENCE in all ten runs**. The public evidence consists of summary statistics, selected table rows, and code excerpts.

## Key Findings

- An isolated Flush+Reload test returned **8 of 8 correct cases on WSL2** and **3 of 8 on native Linux with mitigations active**. A measurable cache timing difference did not guarantee reliable decoding.
- The classic proof of concept returned **0 of 15 correct bytes on WSL2** and **0 of 14 on native Linux with mitigations active**.
- The project reports approximately **99%** and **94%** reductions in correct positions in the WSL2 and native Linux fence validators, respectively. These reductions describe the tested configurations and this metric.

All experimental values come from the [project's results page](https://zyadtajeddine.github.io/spectre-cache-epfl/results.html).

## Technical Stack

| Layer | Technologies |
| --- | --- |
| Experimental work | C, GCC, x86 cycle counters and cache primitives, LFENCE |
| Platforms | Intel x86, Ubuntu on WSL2, native Linux |
| Public presentation | HTML, CSS, JavaScript, SVG, GitHub Pages |

## Interactive Project Website

The French-language site contains interactive diagrams, cache timing charts, and experimental tables for the three configurations. The report page gives the planned structure of the write-up. [Explore the project website](https://zyadtajeddine.github.io/spectre-cache-epfl/)

## Research Context & Acknowledgements

This bachelor project was carried out at EPFL’s Verification and Computer Architecture (VCA) Lab in spring 2026. Thank you to Prof. Thomas Bourgeat for supervising the project. [VCA Lab](https://vca.epfl.ch/) · [EPFL faculty profile](https://people.epfl.ch/thomas.bourgeat?lang=en)

**Research references**

- Paul Kocher et al. *Spectre Attacks: Exploiting Speculative Execution*, IEEE Symposium on Security and Privacy, 2019. [DOI](https://doi.org/10.1109/SP.2019.00002)
- Yuval Yarom and Katrina Falkner. *FLUSH+RELOAD: A High Resolution, Low Noise, L3 Cache Side-Channel Attack*, USENIX Security Symposium, 2014. [USENIX](https://www.usenix.org/conference/usenixsecurity14/technical-sessions/presentation/yarom)
