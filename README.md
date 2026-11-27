# MemE-WAM project website

Project page: https://thu-wangmx.github.io/MemE-WAM/

Model and training code: https://github.com/Thu-WangMX/MemE-WAM-Memory-Efficient-World-Action-Models-

Static HTML/CSS/JavaScript. No build, external fonts, trackers, or dependencies.
Run `python -m http.server 8080` in this directory to preview.
GitHub Pages serves the root of `main`.

## Editing
- `index.html`: authors, paper links, descriptions, results, and citation.
- `styles.css`: layout, colors, responsive design.
- `script.js`: accessible tabs, latency comparison, citation copy.
- `assets/paper/MemE-WAM.pdf`: supplied manuscript, unchanged.
- `assets/images/`: figures cropped from the manuscript and authored case panels.
- `assets/videos/`: local recorded RoboMME comparison rollouts.
- `citation.bib`: citation without an arXiv identifier or acceptance claim.

## Source of results
Numerical results follow the supplied manuscript (Tables 1–6 and Section 4.4).
RMBench shows selected baselines; RoboMME and component ablations reproduce the paper tables.
The latency toggle compares the same optimization setting for both methods.
Recordings are illustrative cases, not throughput measurements.

Design reference: [ST-WAM project page](https://thu-wangmx.github.io/st-wam/).
