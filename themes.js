/* FBHY palettes. Load in <head>, after style.css. */
(() => {
  // id, name, description, bg, alt, soft, line, text, dim, accent, second accent, text-on-accent
  const dark = [
    ['oni', 'Oni Crimson', 'Obsidian cinema charcoal & torii vermilion', '#141214', '#100e10', '#1f1b1e', '#342c30', '#ece4e1', '#a89c9b', '#ff5a3c', '#d8a47f', '#190704'],
    ['oled', 'OLED Obsidian', 'True #000000 theater & crisp ice blue', '#000000', '#000000', '#0b0d10', '#1d2229', '#e6edf3', '#939da8', '#8fd3ff', '#c9ecff', '#00131f'],
    ['violet', 'Midnight Violet', 'Deep amethyst dusk & electric lavender', '#151026', '#110c20', '#201937', '#352b55', '#e9e4f7', '#a79fc2', '#b794ff', '#f0a6e8', '#170a30'],
    ['neon', 'Neon Tokyo', 'Shinjuku midnight, magenta & cyber cyan', '#0d0b1e', '#090817', '#17142f', '#2d2852', '#eae8fa', '#9f9cc4', '#ff4fc3', '#35e6f2', '#22001a'],
    ['blood', 'Blood Moon', 'Noir eclipse shadow & deep scarlet', '#0e0809', '#090405', '#190f11', '#321b1f', '#eadfdf', '#a69193', '#f0364a', '#d98c6a', '#140003'],
    ['amber', 'Solar Amber', 'Espresso matte & molten lantern gold', '#19130e', '#140f0b', '#251c14', '#3d2f21', '#f0e6d8', '#b0a08b', '#ffb43a', '#ff8a4c', '#241600'],
    ['matcha', 'Matcha Dusk', 'Deep pine slate & celadon jade', '#141c1a', '#101715', '#1c2724', '#30403b', '#e1ebe5', '#98aca3', '#a3d9b1', '#d6dc8f', '#0c2015'],
    ['forest', 'Forest Spirit', 'Ancient moss canopy & glowing emerald', '#0c150e', '#09100b', '#142117', '#253a2a', '#e0eddf', '#93aa94', '#3ee68a', '#b5e655', '#002a13'],
    ['ocean', 'Oceanic Mist', 'Abyssal teal-navy & glacial cyan', '#08161f', '#061119', '#0f222e', '#1f3a4a', '#dcecf2', '#8faab7', '#6fe0e8', '#a9c8ff', '#002428'],
    ['sunset', 'Sunset Torii', 'Warm charcoal umber & dusk coral', '#1c1614', '#171210', '#28201d', '#413330', '#f1e5df', '#b3a19a', '#ff8566', '#ffc16b', '#2a0b02'],
    ['sakura', 'Sakura Dusk', 'Smoked bronze & soft blossom rose', '#1d1719', '#181315', '#292123', '#443639', '#f2e6e8', '#b5a1a5', '#f4a6bd', '#d9ae86', '#300d19'],
    ['ronin', 'Cyber Ronin', 'Carbon matte & tactical acid-lime', '#121312', '#0e0f0e', '#1b1d1b', '#30342e', '#e6e9e1', '#999f93', '#c8f542', '#f5a623', '#172000'],
    ['mono', 'Monochrome', 'Pure black theater & high-contrast chalk', '#000000', '#000000', '#101010', '#333333', '#f5f5f5', '#ababab', '#ffffff', '#cfcfcf', '#000000'],
  ];
  const light = [
    ['arctic', 'Arctic Studio', 'Daylight alabaster & crisp ink crimson', '#fbfbf9', '#f2f3f1', '#ecedeb', '#dadcda', '#22252a', '#5c626b', '#b3132f', '#27496d', '#ffffff'],
    ['kyoto', 'Kyoto Paper', 'Warm washi parchment & sumi cinnabar', '#f3ead7', '#ece1ca', '#e8dcc2', '#d4c4a3', '#2b241c', '#665a49', '#a8321a', '#3f5b4b', '#fff9ee'],
    ['ivory', 'Ivory Editorial', 'Minimal gallery paper & sapphire ink', '#fdfcf6', '#f7f5ec', '#f1efe4', '#dfdccd', '#1f2430', '#5b6070', '#1f46a8', '#7a5a14', '#ffffff'],
  ];

  const KEY = 'fbhy-palette';
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const originalMeta = meta?.content;
  const all = [...dark, ...light];

  // !important lets a palette win over inline styles and the old data-theme rules.
  const rules = all.map(p => {
    const [id, , , bg, alt, soft, line, text, dim, accent, second, on] = p;
    const vars = { bg, alt, soft, line, text, dim, accent, brand: accent, second, on,
      tip: `color-mix(in srgb, ${accent} 11%, ${bg})` };
    const body = Object.entries(vars).map(([k, v]) => `--${k}:${v}!important`).join(';');
    const scheme = light.includes(p) ? 'light' : 'dark';
    return `html[data-palette="${id}"],html[data-palette="${id}"] [data-theme]{${body};color-scheme:${scheme}!important}`;
  });

  const style = document.createElement('style');
  style.textContent = rules.join('\n') + `
    html[data-palette] .tag { color: var(--second); }
    html[data-palette] ::selection { background: var(--brand); color: var(--on); }
    #tm { width: min(310px, calc(100vw - 24px)); max-height: calc(100dvh - 80px); overflow-y: auto; overscroll-behavior: contain; }
    #tm .pals h4 { margin: 16px 0 6px; }
    #tm .pals button { display: grid; grid-template-columns: 34px 1fr; gap: 10px; align-items: center; width: 100%;
      text-align: left; padding: 6px; border: 1px solid transparent; border-radius: 8px; background: none; cursor: pointer; }
    #tm .pals button:hover { background: var(--soft); }
    #tm .pals button[aria-pressed="true"] { border-color: var(--brand); background: var(--soft); }
    #tm .chip { width: 34px; height: 34px; border-radius: 8px; border: 1px solid #8886;
      background: linear-gradient(135deg, var(--a) 50%, var(--b) 50%); }
    #tm .pals b { display: block; font-size: 13.5px; line-height: 1.3; }
    #tm .pals small { display: block; font-size: 11.5px; line-height: 1.35; color: var(--dim); }
  `;
  document.head.append(style);

  function apply(id) {
    const p = all.find(x => x[0] === id);
    if (p) root.dataset.palette = id;
    else delete root.dataset.palette;
    if (meta) meta.content = p ? p[3] : originalMeta;
    document.querySelectorAll('[data-p]').forEach(b =>
      b.setAttribute('aria-pressed', b.dataset.p === id));
  }

  function choose(id) {
    apply(id);
    try { localStorage.setItem(KEY, id); } catch {}
  }

  let saved = '';
  try { saved = localStorage.getItem(KEY) || ''; } catch {}
  apply(saved); // runs before first paint, so no flash

  document.addEventListener('DOMContentLoaded', () => {
    const menu = document.getElementById('tm');
    if (!menu) return;
    const box = document.createElement('div');
    box.className = 'pals';
    const item = p => `<button type="button" data-p="${p[0]}">
      <span class="chip" style="--a:${p[3]};--b:${p[9]}"></span>
      <span><b>${p[1]}</b><small>${p[2]}</small></span></button>`;
    box.innerHTML = `<h4>Dark cinema palettes (13)</h4>${dark.map(item).join('')}
      <h4>Daylight editorial (3)</h4>${light.map(item).join('')}`;
    menu.append(box);

    // Capture phase: runs before any handlers in app.js.
    menu.addEventListener('click', e => {
      const pick = e.target.closest('[data-p]');
      if (pick) { e.stopPropagation(); choose(pick.dataset.p); }
      else if (e.target.closest('[data-m], #sw button')) choose(''); // old controls take over
    }, true);

    apply(saved);
  });
})();