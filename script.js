'use strict';
document.querySelectorAll('[data-tabs]').forEach(group => {
  const tabs = [...group.querySelectorAll('[role=tab]')];
  function select(tab) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !selected;
      if (!selected) panel.querySelectorAll('video').forEach(video => video.pause());
    });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); select(tabs[next]); tabs[next].focus(); }
    });
  });
});
function setLatency(optimized) {
  document.getElementById('latency-standard').setAttribute('aria-pressed', String(!optimized));
  document.getElementById('latency-optimized').setAttribute('aria-pressed', String(optimized));
  document.getElementById('ling-ms').textContent = optimized ? '511 ms' : '687 ms';
  document.getElementById('meme-ms').textContent = optimized ? '127 ms' : '244 ms';
  document.getElementById('ling-bar').style.width = optimized ? `${511 / 687 * 100}%` : '100%';
  document.getElementById('meme-bar').style.width = `${(optimized ? 127 : 244) / 687 * 100}%`;
  document.getElementById('speedup').textContent = optimized ? '4.0×' : '2.8×';
  document.getElementById('latency-note').textContent = optimized
    ? 'Both methods use torch.compile and DiT velocity caching. Fixed bar scale: 0–687 ms.'
    : 'Both methods measured without the additional inference optimizations.';
}
document.getElementById('latency-standard').addEventListener('click', () => setLatency(false));
document.getElementById('latency-optimized').addEventListener('click', () => setLatency(true));
document.getElementById('copy-bib').addEventListener('click', async () => {
  const status = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(document.getElementById('bibtex').textContent);
    status.textContent = 'BibTeX copied to clipboard.';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('bibtex'));
    const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range);
    status.textContent = 'Citation selected. Press Ctrl+C or Command+C to copy.';
  }
});
