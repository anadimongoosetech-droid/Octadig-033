/* Imperative page behaviours (scroll demos, animations, scaling), carried over
   unchanged from the static build. Started once from components/Behaviors.jsx. */

export class OctadigPage {
  pfInit() {
    const root = document.getElementById("pf");
    if (!root) return;
    const q = (s) => Array.from(root.querySelectorAll(s));
    const tabs = q(".pf-tab"),
      lefts = q(".pf-left"),
      panels = q(".pf-panel"),
      caps = q(".pf-cap"),
      dots = q(".pf-dot");
    const DUR = 7000;
    let cur = -1,
      el = 0,
      vis = false,
      hold = false;
    const show = (i) => {
      const n = (i + 3) % 3;
      const first = cur < 0;
      cur = n;
      el = 0;
      [tabs, lefts, caps, dots].forEach((L) => L.forEach((x, k) => x.classList.toggle("on", k === n)));
      panels.forEach((p, k) => {
        const on = k === n;
        p.classList.toggle("on", on);
        p.classList.remove("run");
        if (on) {
          void p.offsetWidth;
          p.classList.add("run");
        }
      });
      dots.forEach((d) => {
        const b = d.querySelector("i");
        b.style.animation = "none";
        void b.offsetWidth;
        b.style.animation = "";
      });
    };
    tabs.forEach((t, k) => t.addEventListener("click", () => show(k)));
    dots.forEach((t, k) => t.addEventListener("click", () => show(k)));
    root.addEventListener("mouseenter", () => {
      hold = true;
      root.classList.add("pf-hold");
    });
    root.addEventListener("mouseleave", () => {
      hold = false;
      root.classList.remove("pf-hold");
    });
    show(0);
    if ("IntersectionObserver" in window) {
      this.ioPf = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            const was = vis;
            vis = e.isIntersecting;
            if (vis && !was) show(cur < 0 ? 0 : cur);
          });
        },
        { threshold: 0.35 },
      );
      this.ioPf.observe(root);
    } else {
      vis = true;
    }
    const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.tPf = setInterval(() => {
      if (!vis || hold || still) return;
      el += 100;
      if (el >= DUR) show(cur + 1);
    }, 100);
  }
  wfInit() {
    if (!document.getElementById("wf-card")) return;
    {
      const $ = (i) => document.getElementById(i),
        RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
      /* icons, drawn in a 24x24 box */
      const I = {
        repo: '<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M9 7h6"/>',
        file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
        pkg: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
        key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2 2M14 9l2 2"/>',
        globe:
          '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9s-1 6.4-3.6 9c-2.6-2.6-3.6-5.6-3.6-9s1-6.4 3.6-9z"/>',
        route: '<path d="M4 12h12M12 7l5 5-5 5"/><circle cx="4" cy="12" r="1.6"/>',
        fn: '<path d="M9 4c-2 0-3 1-3 3v2c0 1.5-1 3-2.5 3C5 12 6 13.5 6 15v2c0 2 1 3 3 3M15 4c2 0 3 1 3 3v2c0 1.5 1 3 2.5 3-1.5 0-2.5 1.5-2.5 3v2c0 2-1 3-3 3"/>',
        lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
        user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.6-4 4.6-6 8-6s6.4 2 8 6"/>',
        doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
        pr: '<circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 7v10M18 17V9a3 3 0 0 0-3-3h-4M13 3l-2 3 2 3"/>',
        rescan: '<path d="M20 12a8 8 0 1 1-2.4-5.7"/><path d="M20 4v4h-4"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
        db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
        sev: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.5"/>',
      };
      const C = {
        yel: ["#e7b416", "#fff6d2"],
        teal: ["#2f8fb5", "#e6f4fa"],
        blue: ["#006fae", "#e7f2fb"],
        pur: ["#579dc8", "#ebf5fb"],
        red: ["#e04848", "#fdeaea"],
        grn: ["#279366", "#e5f5ee"],
        gray: ["#8a93a6", "#f2f4f8"],
      };
      const S =
        "M60 2C81.29 2 92.22 18.99 93.8 37.32C94.03 36.87 94.26 36.41 94.4 36C94.7 35.3 95 34.7 95.2 34C95.4 33.4 95.6 32.7 95.7 32.1C95.8 31.5 95.9 30.9 95.9 30.2C95.97 29.8 95.94 29.4 95.92 29C95.91 28.8 95.9 28.6 95.9 28.4C95.8 27.8 95.7 27.2 95.5 26.6C95.3 26 95.1 25.4 94.8 24.9C94.5 24.3 94 23.5 93.8 23.2C92.34 21.9 92.2 19.66 93.5 18.2C94.8 16.74 97.04 16.6 98.5 17.9C98.9 18.3 100.4 19.3 101.2 20.1C102 21 102.7 22 103.3 23C103.9 24 104.4 25.1 104.8 26.2C105.1 27.3 105.4 28.4 105.6 29.6C105.8 30.7 105.8 31.9 105.8 33C105.8 34.1 105.7 35.3 105.6 36.4C105.4 37.5 105.2 38.5 104.9 39.5C104.6 40.6 104.4 41.6 104 42.7C103.5 43.7 103 44.9 102.4 45.9C101.8 47 101.1 48 100.3 48.9C99.5 49.8 98.6 50.7 97.7 51.5C96.8 52.3 95.8 53.1 94.7 53.7C93.97 54.17 93.24 54.54 92.51 54.89C92.38 55.42 92.24 55.94 92.09 56.46C92.16 56.47 92.23 56.49 92.3 56.5C92.9 56.5 93.5 56.5 94.1 56.4L95.9 56.1C96.4 55.9 97 55.7 97.6 55.4C98.2 55.1 98.9 54.7 99.5 54.3C100.2 54 100.9 53.5 101.5 53.1C102.1 52.6 102.6 52.2 103.2 51.7L104.7 50.2C105.1 49.7 105.5 49.1 105.9 48.5C106.3 47.9 106.6 47.3 106.9 46.7C107.2 46 107.4 45.4 107.6 44.7C107.8 44 108 43 108.1 42.6C107.96 40.67 109.42 38.99 111.35 38.85C113.28 38.71 114.96 40.17 115.1 42.1C115.2 42.7 115.5 44.4 115.6 45.6C115.6 46.8 115.4 48 115.2 49.1C115 50.3 114.7 51.5 114.3 52.6C113.9 53.7 113.4 54.7 112.8 55.7C112.2 56.8 111.6 57.7 110.9 58.7C110.2 59.6 109.4 60.4 108.6 61.2C107.8 62.1 107 62.8 106.2 63.5C105.3 64.2 104.5 64.9 103.5 65.6C102.5 66.2 101.4 66.9 100.2 67.4C99.1 68 97.9 68.4 96.6 68.7C95.4 69.1 94.1 69.3 92.9 69.4C91.6 69.6 90.3 69.6 89 69.5C88 69.42 86.99 69.29 85.99 69.14C85.79 69.4 85.58 69.67 85.38 69.93C85.48 70.02 85.59 70.11 85.7 70.2C86.2 70.6 86.7 71 87.2 71.3C87.8 71.6 88.3 71.9 88.9 72.2L90.7 72.8C91.3 73 91.9 73.1 92.6 73.2C93.3 73.3 94.1 73.3 94.9 73.4H97.2C98 73.3 98.7 73.3 99.4 73.2C100.1 73.1 100.8 72.9 101.4 72.7C102.1 72.5 102.8 72.3 103.4 72C104 71.7 104.7 71.4 105.2 71.1C105.8 70.7 106.4 70.3 106.9 69.8C107.5 69.4 108.2 68.6 108.5 68.3C109.5 66.76 111.53 66.26 113.14 67.15C114.74 68.05 115.38 70.04 114.6 71.7C114.4 72.3 113.7 73.9 113.1 74.9C112.5 75.9 111.8 76.9 111 77.7C110.1 78.6 109.2 79.4 108.3 80.1C107.4 80.8 106.3 81.4 105.3 82C104.3 82.5 103.2 83 102.1 83.4C101 83.8 99.9 84.1 98.8 84.3C97.7 84.6 96.6 84.8 95.5 84.9C94.4 85.1 93.4 85.2 92.2 85.2C91 85.3 89.8 85.3 88.5 85.1C87.3 85 86.1 84.8 84.9 84.5C83.7 84.2 82.5 83.8 81.4 83.3C80.2 82.8 79.1 82.3 78 81.7C76.9 81 75.9 80.3 74.9 79.5C74.76 79.39 74.62 79.27 74.47 79.16L74.6 79.6L75.5 81.7C75.8 82.4 76.2 83 76.6 83.7C76.9 84.3 77.4 85 77.8 85.6C78.3 86.2 78.8 86.7 79.3 87.3C79.8 87.9 80.5 88.5 81.1 89.1C81.7 89.7 82.3 90.2 82.9 90.7C83.6 91.2 84.2 91.6 84.8 92C85.5 92.4 86.1 92.8 86.8 93.1C87.5 93.4 88.2 93.7 88.9 93.9C89.6 94.1 90.3 94.3 91 94.4C91.8 94.5 92.5 94.5 93.3 94.5C94 94.5 95.2 94.4 95.5 94.4C97.32 93.74 99.34 94.68 100 96.5C100.66 98.32 99.72 100.34 97.9 101C97.4 101.2 95.7 102.1 94.6 102.5C93.4 102.8 92.2 103 91 103.1C89.7 103.3 88.5 103.3 87.3 103.2C86.1 103.1 84.8 102.9 83.7 102.6C82.5 102.3 81.3 101.9 80.2 101.5Q78.55 100.9 76.9 100C75.9 99.5 74.9 98.9 74 98.2C73 97.6 72.1 97 71.2 96.3C70.3 95.6 69.4 94.8 68.5 93.9C67.7 93.1 66.8 92.2 66.1 91.3C65.3 90.4 64.6 89.4 63.9 88.4C63.2 87.4 62.6 86.3 62 85.3C61.51 84.23 61.03 83.16 60.54 82C60.36 82 60.18 82 60 82C59.82 82 59.64 82 59.46 82C58.97 83.16 58.49 84.23 58 85.3C57.4 86.3 56.8 87.4 56.1 88.4C55.4 89.4 54.7 90.4 53.9 91.3C53.2 92.2 52.3 93.1 51.5 93.9C50.6 94.8 49.7 95.6 48.8 96.3C47.9 97 47 97.6 46 98.2C45.1 98.9 44.1 99.5 43.1 100C42 100.6 40.9 101.1 39.8 101.5C38.7 101.9 37.5 102.3 36.3 102.6C35.2 102.9 33.9 103.1 32.7 103.2C31.5 103.3 30.3 103.3 29 103.1C27.8 103 26.6 102.8 25.4 102.5C24.3 102.1 22.6 101.2 22.1 101C20.28 100.34 19.34 98.32 20 96.5C20.66 94.68 22.68 93.74 24.5 94.4C24.8 94.4 26 94.5 26.7 94.5C27.5 94.5 28.2 94.5 29 94.4C29.7 94.3 30.4 94.1 31.1 93.9C31.8 93.7 32.5 93.4 33.2 93.1C33.9 92.8 34.5 92.4 35.2 92C35.8 91.6 36.4 91.2 37.1 90.7C37.7 90.2 38.3 89.7 38.9 89.1C39.5 88.5 40.2 87.9 40.7 87.3C41.2 86.7 41.7 86.2 42.2 85.6C42.6 85 43.1 84.3 43.4 83.7C43.8 83 44.2 82.4 44.5 81.7L45.4 79.6L45.53 79.16C45.38 79.27 45.24 79.39 45.1 79.5C44.1 80.3 43.1 81 42 81.7C40.9 82.3 39.8 82.8 38.6 83.3C37.5 83.8 36.3 84.2 35.1 84.5C33.9 84.8 32.7 85 31.5 85.1C30.2 85.3 29 85.3 27.8 85.2C26.6 85.2 25.6 85.1 24.5 84.9C23.4 84.8 22.3 84.6 21.2 84.3C20.1 84.1 19 83.8 17.9 83.4C16.8 83 15.7 82.5 14.7 82C13.7 81.4 12.6 80.8 11.7 80.1C10.8 79.4 9.9 78.6 9 77.7C8.2 76.9 7.5 75.9 6.9 74.9C6.3 73.9 5.6 72.3 5.4 71.7C4.62 70.04 5.26 68.05 6.86 67.15C8.47 66.26 10.5 66.76 11.5 68.3C11.8 68.6 12.5 69.4 13.1 69.8C13.6 70.3 14.2 70.7 14.8 71.1C15.3 71.4 16 71.7 16.6 72C17.2 72.3 17.9 72.5 18.6 72.7C19.2 72.9 19.9 73.1 20.6 73.2C21.3 73.3 22 73.3 22.8 73.4H25.1C25.9 73.3 26.7 73.3 27.4 73.2C28.1 73.1 28.7 73 29.3 72.8L31.1 72.2C31.7 71.9 32.2 71.6 32.8 71.3C33.3 71 33.8 70.6 34.3 70.2C34.41 70.11 34.52 70.02 34.62 69.93C34.42 69.67 34.21 69.4 34.01 69.14C33.01 69.29 32 69.42 31 69.5C29.7 69.6 28.4 69.6 27.1 69.4C25.9 69.3 24.6 69.1 23.4 68.7C22.1 68.4 20.9 68 19.8 67.4C18.6 66.9 17.5 66.2 16.5 65.6C15.5 64.9 14.7 64.2 13.8 63.5C13 62.8 12.2 62.1 11.4 61.2C10.6 60.4 9.8 59.6 9.1 58.7C8.4 57.7 7.8 56.8 7.2 55.7C6.6 54.7 6.1 53.7 5.7 52.6C5.3 51.5 5 50.3 4.8 49.1C4.6 48 4.4 46.8 4.4 45.6C4.5 44.4 4.8 42.7 4.9 42.1C5.04 40.17 6.72 38.71 8.65 38.85C10.58 38.99 12.04 40.67 11.9 42.6C12 43 12.2 44 12.4 44.7C12.6 45.4 12.8 46 13.1 46.7C13.4 47.3 13.7 47.9 14.1 48.5C14.5 49.1 14.9 49.7 15.3 50.2L16.8 51.7C17.4 52.2 17.9 52.6 18.5 53.1C19.1 53.5 19.8 54 20.5 54.3C21.1 54.7 21.8 55.1 22.4 55.4C23 55.7 23.6 55.9 24.1 56.1L25.9 56.4C26.5 56.5 27.1 56.5 27.7 56.5C27.77 56.49 27.84 56.47 27.91 56.46C27.76 55.94 27.62 55.42 27.49 54.89C26.76 54.54 26.03 54.17 25.3 53.7C24.2 53.1 23.2 52.3 22.3 51.5C21.4 50.7 20.5 49.8 19.7 48.9C18.9 48 18.2 47 17.6 45.9C17 44.9 16.5 43.7 16 42.7C15.6 41.6 15.4 40.6 15.1 39.5C14.8 38.5 14.6 37.5 14.4 36.4C14.3 35.3 14.2 34.1 14.2 33C14.2 31.9 14.2 30.7 14.4 29.6C14.6 28.4 14.9 27.3 15.2 26.2C15.6 25.1 16.1 24 16.7 23C17.3 22 18 21 18.8 20.1C19.6 19.3 21.1 18.3 21.5 17.9C22.96 16.6 25.2 16.74 26.5 18.2C27.8 19.66 27.66 21.9 26.2 23.2C26 23.5 25.5 24.3 25.2 24.9C24.9 25.4 24.7 26 24.5 26.6C24.3 27.2 24.2 27.8 24.1 28.4C24.1 28.6 24.09 28.8 24.08 29C24.06 29.4 24.03 29.8 24.1 30.2C24.1 30.9 24.2 31.5 24.3 32.1C24.4 32.7 24.6 33.4 24.8 34C25 34.7 25.3 35.3 25.6 36C25.74 36.41 25.97 36.87 26.2 37.32C27.78 18.99 38.71 2 60 2ZM42 47C42 50.87 44.69 54 48 54C51.31 54 54 50.87 54 47C54 43.13 51.31 40 48 40C44.69 40 42 43.13 42 47ZM66 47C66 50.87 68.69 54 72 54C75.31 54 78 50.87 78 47C78 43.13 75.31 40 72 40C68.69 40 66 43.13 66 47Z";
      const Y = 300;
      /* scene builders */
      function node({ x, y = Y, ic, c, t, s, d, r = 40, badge, hot, mono }) {
        const [k, f] = C[c];
        let o = `<g class="n" style="animation-delay:${d}s">`;
        if (hot)
          o += `<circle class="pulse" cx="${x}" cy="${y}" r="${r + 4}" fill="${C.red[1]}" stroke="${C.red[0]}" stroke-opacity=".4" style="animation-delay:${d + 0.6}s"/>`;
        o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${k}" stroke-width="2.6"/>`;
        if (hot)
          o += `<circle cx="${x}" cy="${y}" r="${r - 9}" fill="none" stroke="${C.red[0]}" stroke-width="1.6" stroke-dasharray="4 4" class="scan"/>`;
        o += `<g transform="translate(${x - 14} ${y - 14}) scale(1.17)" fill="none" stroke="${k}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[ic]}</g>`;
        o += `<text x="${x}" y="${y + r + 28}" text-anchor="middle" font-size="17" fill="#091a26" ${mono ? 'font-family="JetBrains Mono,monospace" font-size="15"' : ""}>${t}</text><text x="${x}" y="${y + r + 48}" text-anchor="middle" font-size="13" fill="#56656f">${s}</text></g>`;
        if (badge) {
          const bx = x + r * 0.72,
            by = y + r * 0.72,
            bd = d + 0.9;
          o +=
            badge === "ok"
              ? `<g class="bd" style="animation-delay:${bd}s"><circle cx="${bx}" cy="${by}" r="15" fill="#2f7d52" stroke="#fff" stroke-width="2"/><path d="M${bx - 6} ${by}l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>`
              : badge === "warn"
                ? `<g class="bd" style="animation-delay:${bd}s"><path d="M${bx} ${by - 17} L${bx + 18} ${by + 13} L${bx - 18} ${by + 13}Z" fill="#f5b800" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M${bx} ${by - 5}v8M${bx} ${by + 8}v.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`
                : `<g class="bd" style="animation-delay:${bd}s"><circle cx="${bx}" cy="${by}" r="15" fill="#fff" stroke="${C.red[0]}" stroke-width="2"/><path d="M${bx} ${by - 6}v6M${bx} ${by + 4}v.5" stroke="${C.red[0]}" stroke-width="2.6" stroke-linecap="round"/></g>`;
        }
        return o;
      }
      let gid = 0;
      function link(x1, x2, c1, c2, d, { y1 = Y, y2 = Y, hot = false, w = 3 } = {}) {
        const id = "g" + gid++,
          l = Math.hypot(x2 - x1, y2 - y1);
        return `<defs><linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C[c1][0]}"/><stop offset="1" stop-color="${C[c2][0]}"/></linearGradient></defs>
 <path class="ln" style="--l:${l};animation-delay:${d}s" d="M${x1} ${y1} L${x2} ${y2}" stroke="url(#${id})" stroke-width="${w}" fill="none"/>
 ${hot ? `<path class="hot" style="animation-delay:${d + 0.3}s" d="M${x1} ${y1} L${x2} ${y2}" stroke="${C.red[0]}" stroke-opacity=".28" stroke-width="12" fill="none"/>` : ""}
 ${RM ? "" : `<circle r="4.5" fill="${C[c2][0]}" opacity="0"><animate attributeName="opacity" values="0;1;1;0" dur="1.6s" begin="${d + 0.8}s" repeatCount="indefinite"/><animateMotion dur="1.6s" begin="${d + 0.8}s" repeatCount="indefinite" path="M${x1} ${y1} L${x2} ${y2}"/></circle>`}`;
      }
      function callout(x, y, w, txt, d, { tone = "red", ptr = "down", px } = {}) {
        w = Math.max(w, Math.max(txt[0].length * 8.1, (txt[1] || "").length * 6.9) + 68);
        x = Math.min(x, 892 - w);
        const k = tone === "red" ? C.red[0] : tone === "blue" ? C.blue[0] : C.grn[0],
          h = txt.length > 1 ? 58 : 42,
          cx = px ?? x + w / 2;
        const ic = tone === "red" ? I.sev : tone === "blue" ? I.user : I.rescan;
        return `<g class="co" style="animation-delay:${d}s"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="#fff" stroke="${k}" stroke-width="1.8"/>
 ${ptr === "down" ? `<path d="M${cx - 9} ${y + h} L${cx} ${y + h + 11} L${cx + 9} ${y + h}" fill="#fff" stroke="${k}" stroke-width="1.8"/><path d="M${cx - 8} ${y + h - 1}h16" stroke="#fff" stroke-width="3"/>` : ""}
 <rect x="${x + 12}" y="${y + (h - 28) / 2}" width="28" height="28" rx="6" fill="${tone === "red" ? C.red[1] : tone === "blue" ? C.blue[1] : C.grn[1]}"/>
 <g transform="translate(${x + 16} ${y + (h - 28) / 2 + 4}) scale(.84)" fill="none" stroke="${k}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</g>
 ${txt.map((t, i) => `<text x="${x + 52}" y="${y + (txt.length > 1 ? 24 + i * 19 : 27)}" font-size="${i ? 12.5 : 15}" fill="${i ? "#56656f" : "#091a26"}">${t}</text>`).join("")}</g>`;
      }
      const octadigNode = (
        x,
        y,
        d,
        label = "Octadig",
        sub = "Read-only analysis",
      ) => `<g class="n" style="animation-delay:${d}s"><circle class="pulse" cx="${x}" cy="${y}" r="44" fill="#e7f2fb" stroke="#006fae" stroke-opacity=".35"/><circle cx="${x}" cy="${y}" r="40" fill="#091a26"/><g transform="translate(${x - 15.6} ${y - 14.6}) scale(.26)"><path d="${S}" fill="#fff" fill-rule="evenodd"/></g>
 <text x="${x}" y="${y + 68}" text-anchor="middle" font-size="17" fill="#091a26" font-weight="600">${label}</text><text x="${x}" y="${y + 88}" text-anchor="middle" font-size="13" fill="#56656f">${sub}</text></g>`;
      const chip = (x, y, t, d, c = "gray") => {
        const w = t.length * 7.4 + 22;
        return `<g class="co" style="animation-delay:${d}s"><rect x="${x - w / 2}" y="${y}" width="${w}" height="24" rx="12" fill="#fff" stroke="${C[c][0]}"/><text x="${x}" y="${y + 16.5}" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="12" fill="${C[c][0]}">${t}</text></g>`;
      };
      const svg = (b) => `<svg viewBox="0 0 900 460" role="img" font-family="Inter,system-ui,sans-serif">${b}</svg>`;

      const T = [
        {
          word: "Discover",
          sub: "Cryptographic discovery",
          desc: "Connect a repository with read-only access. Octadig maps the algorithms, key sizes, configurations and crypto libraries in your code and dependencies.",
          crumb: "payments-api · first scan",
          href: "#discover",
          icon: '<circle cx="14" cy="15" r="8"/><path d="M20 21l7 7"/><path d="M27 4l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="currentColor" stroke="none"/>',
          at: "Octadig · Discovery",
          ad: "Reads, never writes. Octadig scans source and dependencies and builds a cryptographic inventory with file, line and confidence for every finding.",
          tag: "Discovery",
          tagc: "#2f8fb5",
          build: () =>
            svg(
              link(110, 290, "yel", "blue", 0.5) +
                link(290, 470, "blue", "teal", 1.4) +
                link(470, 650, "teal", "pur", 2.1) +
                link(650, 820, "pur", "red", 2.8) +
                node({ x: 110, ic: "repo", c: "yel", t: "payments-api", s: "Code repository", d: 0, badge: "ok" }) +
                octadigNode(290, Y, 0.9, "Octadig", "Read-only scan") +
                node({ x: 470, ic: "file", c: "teal", t: "token.service.ts", s: "Source file", d: 1.7, mono: 1 }) +
                node({ x: 650, ic: "pkg", c: "pur", t: "crypto library", s: "Dependency", d: 2.4 }) +
                node({ x: 820, ic: "key", c: "red", t: "RSA-1024", s: "Algorithm · weak key size", d: 3.1, badge: "warn", mono: 1 }) +
                chip(470, 175, "SHA-1 · pdf.service.ts", 3.6) +
                chip(650, 140, "AES-128-CBC · vault.ts", 3.9) +
                chip(800, 175, "MD5 · legacy.util.ts", 4.2) +
                `<g class="co" style="animation-delay:3.6s"><path d="M470 199v45M650 164v80M810 199v45" stroke="#d2e0e8" stroke-dasharray="3 4"/></g>` +
                callout(40, 80, 300, ["412 files · 37 cryptographic findings", "Inventory built with file, line and confidence"], 4.5, {
                  tone: "blue",
                  px: 110,
                }),
            ),
        },
        {
          word: "Investigate",
          sub: "Contextual and reachability analysis",
          desc: "Octadig traces call paths and dataflow from the entry point to the weak operation, then asks your engineers for the context only people know.",
          crumb: "case #0142 · call path",
          href: "#investigate",
          icon: '<circle cx="7" cy="9" r="3"/><circle cx="27" cy="25" r="3"/><circle cx="17" cy="17" r="3"/><path d="M9.5 11l5 4M19.5 19l5 4"/><path d="M27 4l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="currentColor" stroke="none"/>',
          at: "Octadig · Investigation",
          ad: "Connects the finding to your architecture: controllers, services and dependencies. It separates confirmed, likely, heuristic and AI-lead findings, so uncertainty stays visible.",
          tag: "Investigation",
          tagc: "#006fae",
          build: () =>
            svg(
              `<g class="n" style="animation-delay:0s"><circle cx="110" cy="130" r="34" fill="#e7f2fb" stroke="#006fae" stroke-width="2"/><g transform="translate(96 116) scale(1.17)" fill="none" stroke="#006fae" stroke-width="1.6">${I.globe}</g><text x="64" y="135" text-anchor="end" font-size="13" fill="#56656f">Internet-</text><text x="64" y="151" text-anchor="end" font-size="13" fill="#56656f">facing</text></g>` +
                link(110, 110, "blue", "blue", 0.4, { y1: 164, y2: 260, w: 2.4 }) +
                link(110, 290, "blue", "teal", 1.1, { hot: 1 }) +
                link(290, 470, "teal", "pur", 1.8, { hot: 1 }) +
                link(470, 650, "pur", "red", 2.5, { hot: 1 }) +
                link(650, 820, "red", "gray", 3.2) +
                node({ x: 110, ic: "route", c: "blue", t: "POST /payouts", s: "API route", d: 0.6, mono: 1 }) +
                node({ x: 290, ic: "fn", c: "teal", t: "PayoutController", s: "Controller", d: 1.3 }) +
                node({ x: 470, ic: "fn", c: "pur", t: "TokenService.sign", s: "Service", d: 2.0, mono: 1 }) +
                node({ x: 650, ic: "key", c: "red", t: "RSA-1024 key", s: "Weak operation", d: 2.7, hot: 1, badge: "alert", mono: 1 }) +
                node({ x: 820, ic: "db", c: "gray", t: "payouts DB", s: "Signed records", d: 3.4 }) +
                callout(300, 140, 300, ["Reachable from production: likely", "Dataflow: req.body → jwt.sign(payload, key)"], 3.9, {
                  px: 470,
                }) +
                callout(530, 40, 320, ["Engineer context added", "Signs real payouts · secret 1 to 10 years · live"], 4.8, {
                  tone: "blue",
                  px: 650,
                }),
            ),
        },
        {
          word: "Report",
          sub: "Evidence-based reporting and verification",
          desc: "Findings become a severity-scored report with evidence and a prioritised fix list. Your engineers ship the change, and Octadig re-scans to verify where supported.",
          crumb: "report · re-scan",
          href: "#report",
          icon: '<path d="M8 5h12l6 6v18H8z"/><path d="M20 5v6h6M12 20l3 3 6-6"/><path d="M29 2l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" fill="currentColor" stroke="none"/>',
          at: "Octadig · Reporting",
          ad: "Octadig does the analysis and the verification. Your engineers decide and write the fix. An optional expert engagement can review the evidence with your context.",
          tag: "Reporting",
          tagc: "#279366",
          build: () =>
            svg(
              link(110, 290, "red", "blue", 0.5) +
                link(290, 470, "blue", "pur", 1.2) +
                link(470, 650, "pur", "teal", 1.9) +
                link(650, 820, "teal", "grn", 2.6) +
                node({ x: 110, ic: "key", c: "red", t: "RSA-1024", s: "Finding · Likely", d: 0, badge: "alert", mono: 1 }) +
                node({ x: 290, ic: "doc", c: "blue", t: "Octadig report", s: "Severity-scored · evidence", d: 0.8 }) +
                node({ x: 470, ic: "user", c: "pur", t: "Your engineer", s: "Owns the fix", d: 1.5 }) +
                node({ x: 650, ic: "pr", c: "teal", t: "PR #111b22", s: "Swappable signer", d: 2.2, mono: 1 }) +
                octadigNode(820, Y, 2.9, "Re-scan", "Remediation verified") +
                `<g class="bd" style="animation-delay:3.8s"><circle cx="849" cy="329" r="15" fill="#2f7d52" stroke="#fff" stroke-width="2"/><path d="M843 329l4 4 8-8" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></g>` +
                callout(150, 95, 290, ["Severity: CRITICAL · fix first", "Prioritised fix list · 3 of 37 critical"], 3.3, { px: 290 }) +
                callout(600, 95, 270, ["Re-scan clean", "RSA-1024 no longer present"], 4.2, { tone: "grn", px: 820 }) +
                chip(470, 205, "optional · expert review", 3.6, "pur"),
            ),
        },
      ];

      let cur = 0,
        timer = 0,
        paused = false;
      const card = $("wf-card");
      function show(i, user) {
        cur = i;
        gid = 0;
        const t = T[i];
        [0, 1, 2].forEach((j) => {
          $("wf-t" + j).setAttribute("aria-selected", j === i);
          $("wf-dots").children[j].setAttribute("aria-current", j === i);
        });
        card.setAttribute("aria-labelledby", "t" + i);
        card.classList.add("swap");
        setTimeout(
          () => {
            $("wf-bigic").innerHTML = t.icon;
            $("wf-word").textContent = t.word;
            $("wf-sub").textContent = t.sub;
            $("wf-desc").textContent = t.desc;
            $("wf-crumb").textContent = t.crumb;
            $("wf-atitle").textContent = t.at;
            $("wf-adesc").textContent = t.ad;
            const g = $("wf-atag");
            g.textContent = t.tag;
            g.style.color = t.tagc;
            g.style.background = "#fff";
            g.style.borderColor = t.tagc;
            $("wf-stage").innerHTML = t.build();
            card.classList.remove("swap");
          },
          RM ? 0 : 220,
        );
        if (user) paused = true;
        clearTimeout(timer);
        if (!paused && !RM) timer = setTimeout(() => show((cur + 1) % 3), 11000);
      }
      [0, 1, 2].forEach((i) => {
        $("wf-t" + i).onclick = () => show(i, true);
        $("wf-dots").children[i].onclick = () => show(i, true);
      });
      document.querySelector("#wf .tabs").addEventListener("keydown", (e) => {
        if (!/Arrow(Left|Right)/.test(e.key)) return;
        const n = (cur + (e.key === "ArrowRight" ? 1 : 2)) % 3;
        show(n, true);
        $("wf-t" + n).focus();
      });
      show(0);
      if (window.IntersectionObserver) {
        new IntersectionObserver(
          (es) =>
            es.forEach((e) => {
              if (e.isIntersecting) {
                show(cur, false);
              } else {
                clearTimeout(timer);
              }
            }),
          { threshold: 0.3 },
        ).observe(card);
      }
    }
  }
  siaInit() {
    if (!document.getElementById("sia-icard")) return;
    {
      const $ = (i) => document.getElementById(i),
        RM = matchMedia("(prefers-reduced-motion:reduce)").matches;
      const chev = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 2.5 7.5 6 4 9.5"/></svg>';
      const chk =
        '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5l3 3 7-7"/></svg>';
      const c = (t) => `<code>${t}</code>`;
      /* ---------- investigations ---------- */
      const INV = [
        {
          tab: "Cryptography",
          h: "Cryptographic investigation",
          p: "Octadig finds weak algorithms and key sizes, then proves whether they sit on a path that matters. Pattern matches become evidence, or stay clearly labelled as heuristics.",
          pts: [
            "Algorithms, key sizes, modes and IVs",
            "Call paths and dataflow to the weak operation",
            "Quantum-vulnerable public-key cryptography flagged",
          ],
          crumb: "payments-api · case #0142",
          title: "RSA-1024 key signs production payouts",
          sev: "critical",
          conf: "Likely",
          bars: 2,
          src: "Execution-path evidence",
          steps: [
            ["Locating key generation in " + c("token.service.ts"), "found"],
            ["Reading key parameters: " + c("modulusLength: 1024"), "1024-bit"],
            ["Tracing callers of " + c("TokenService.sign"), "3 paths"],
            ["Following dataflow from " + c("POST /payouts") + " into " + c("jwt.sign"), "reachable"],
            ["Checking where the signature is verified on " + c("/settlements"), "traced"],
            ["Weak key signs live payouts. Severity raised to critical", "res"],
            ["Engineer context requested: how long must signed data stay trusted?", "ctx"],
          ],
        },
        {
          tab: "Secrets & access",
          h: "Secrets and access investigation",
          p: "Secrets, keys and broken access checks are traced to what they unlock, so a committed key in a test folder is not ranked like one that signs production.",
          pts: ["Secrets and private keys in code and history", "Authorisation checks on object lookups", "Values masked in every report"],
          crumb: "payments-api · case #0157",
          title: "Private signing key committed to repository history",
          sev: "critical",
          conf: "Confirmed",
          bars: 3,
          src: "Verified in history",
          steps: [
            ["Scanning history for key material in " + c("certs/"), "found"],
            ["Matching PEM header in " + c("signing.pem"), "private key"],
            ["Finding where the key is loaded: " + c("SignerFactory.create"), "1 path"],
            ["Confirming the same key signs " + c("/webhooks/outbound"), "confirmed"],
            ["Masking the value before writing the report", "masked"],
            ["Anyone with repo access can forge outbound webhooks", "res"],
            ["Engineer context requested: is this key still active in production?", "ctx"],
          ],
        },
        {
          tab: "Dependencies & CI/CD",
          h: "Dependency and pipeline investigation",
          p: "Known vulnerabilities from OSV are checked against how your code actually uses the package, and CI/CD workflows are read for secrets that untrusted code could reach.",
          pts: [
            "Direct and transitive dependencies via OSV",
            "Usage of the vulnerable function in your code",
            "Workflow permissions, triggers and pinned actions",
          ],
          crumb: "payments-api · case #0163",
          title: "Vulnerable JWT verification reached through the auth SDK",
          sev: "high",
          conf: "Likely",
          bars: 2,
          src: "OSV advisory + call path",
          steps: [
            ["Resolving dependency tree from " + c("package-lock.json"), "412 pkgs"],
            ["Matching an OSV advisory on a transitive JWT library", "1 match"],
            ["Checking whether the affected " + c("verify()") + " is called", "called"],
            ["Tracing call from " + c("authMiddleware") + " on " + c("/api/*"), "reachable"],
            ["Reading " + c("ci.yml") + ": deploy secret exposed to PR triggers", "flagged"],
            ["Token verification on every API route depends on the vulnerable path", "res"],
            ["Engineer context requested: can the auth SDK be upgraded this sprint?", "ctx"],
          ],
        },
      ];
      $("sia-htabs").innerHTML = INV.map(
        (v, i) => `<button role="tab" id="sia-ht${i}" aria-selected="${i === 0}">${v.tab}<i></i></button>`,
      ).join("");
      let hi = 0,
        ht = [],
        auto = !RM,
        paused = false;
      function inv(i, user) {
        hi = i;
        ht.forEach(clearTimeout);
        ht = [];
        if (user) paused = true;
        const v = INV[i];
        INV.forEach((_, j) => $("sia-ht" + j).setAttribute("aria-selected", j === i));
        const ic = $("sia-icard");
        ic.classList.remove("fade");
        void ic.offsetWidth;
        ic.classList.add("fade");
        ic.innerHTML = `<h3>${v.h}</h3><p>${v.p}</p><ul>${v.pts.map((x) => `<li>${chk}${x}</li>`).join("")}</ul><a href="#access">Learn more about Octadig investigations <span aria-hidden="true">→</span></a>`;
        $("sia-crumb").textContent = v.crumb;
        $("sia-ftitle").textContent = v.title;
        $("sia-fmeta").innerHTML =
          `<span class="sevp sv-${v.sev}">${v.sev}</span><span><span class="conf">${[0, 1, 2].map((k) => `<i class="${k < v.bars ? "on" : ""}"></i>`).join("")}</span>${v.conf}</span><span>${v.src}</span>`;
        const st = $("sia-istat");
        st.className = "";
        st.innerHTML = "<i></i>investigating";
        $("sia-steps").innerHTML = v.steps
          .map(([t, r], k) => {
            const cls = r === "res" ? " res" : r === "ctx" ? " ctx" : "";
            const tail =
              r === "res" || r === "ctx" ? "" : `<span class="t${/reachable|confirmed|found|masked/.test(r) ? " ok" : ""}">${r}</span>`;
            return `<li class="st${cls}">${chev}<span>${t}</span>${tail}<span></span></li>`;
          })
          .join("");
        const lis = [...$("sia-steps").children];
        lis.forEach((li, k) => {
          if (RM) {
            li.classList.add("in");
            return;
          }
          ht.push(setTimeout(() => li.classList.add("in"), 400 + k * 750));
        });
        const end = RM ? 0 : 400 + lis.length * 750;
        ht.push(
          setTimeout(() => {
            st.className = "done";
            st.innerHTML = "<i></i>evidence written";
          }, end),
        );
        if (!RM && !paused) ht.push(setTimeout(() => inv((hi + 1) % INV.length), end + 5200));
      }
      INV.forEach((_, i) => ($("sia-ht" + i).onclick = () => inv(i, true)));
      let invStarted = false;
      new IntersectionObserver(
        (es) => {
          if (es[0].isIntersecting && !invStarted) {
            invStarted = true;
            inv(0);
          }
        },
        { threshold: 0.25 },
      ).observe($("sia-steps"));

      /* ---------- visibility ---------- */
      const NAV = [
        ["Algorithms", '<circle cx="8" cy="8" r="5"/><path d="M12 12l4 4"/>'],
        ["Keys & certificates", '<circle cx="7" cy="12" r="3.5"/><path d="M10 10l6-6M13.5 6.5l1.5 1.5"/>'],
        ["Crypto libraries", '<path d="M10 2 17 6v8l-7 4-7-4V6z"/><path d="M3 6l7 4 7-4M10 10v8"/>'],
        ["Protocols & TLS", '<rect x="4" y="9" width="12" height="8" rx="1.5"/><path d="M7 9V6.5a3 3 0 0 1 6 0V9"/>'],
        ["Call paths", '<circle cx="4" cy="5" r="2"/><circle cx="16" cy="15" r="2"/><path d="M6 5h4a3 3 0 0 1 3 3v4a3 3 0 0 0 3 3"/>'],
        [
          "Dependencies",
          '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="11" y="11" width="6" height="6" rx="1"/><path d="M9 6h3a2 2 0 0 1 2 2v3"/>',
        ],
        ["Reports", '<path d="M5 2h7l4 4v12H5z"/><path d="M12 2v4h4M8 11h5M8 14h5"/>'],
      ];
      const COL = ["#006fae", "#9dd6fa", "#d2eaf9", "#d9363e", "#e8a33a"];
      const V = [
        {
          t: "Visibility",
          h: "Continuously map cryptography across code and dependencies.",
          nav: 0,
          title: "Cryptographic Inventory",
          donut: {
            n: 214,
            l: "Assets",
            seg: [
              ["Public-key", 96],
              ["Symmetric", 61],
              ["Hashes", 43],
              ["Weak", 14],
            ],
          },
          tt: "Top algorithms",
          tops: [
            ["RSA", "#006fae", 58, "quantum-vuln"],
            ["ECDSA P-256", "#64baf0", 38, "quantum-vuln"],
            ["AES-256-GCM", "#2f9e6b", 34, "ok"],
            ["SHA-256", "#2f9e6b", 29, "ok"],
            ["AES-128-CBC", "#e8a33a", 17, "review"],
            ["MD5", "#d9363e", 9, "weak"],
          ],
          cols: ["Asset", "Algorithm", "Location"],
          rows: [
            ["Payout signing key", "RSA-1024", "src/token.service.ts:14", "Likely"],
            ["Session cipher", "AES-128-CBC", "src/vault.ts:41", "Likely"],
            ["Password hash", "MD5", "src/auth/hash.ts:22", "Confirmed"],
            ["TLS client", "ECDHE P-256", "src/http/client.ts:8", "Confirmed"],
            ["Webhook HMAC", "SHA-256", "src/webhooks/sign.ts:30", "Confirmed"],
          ],
        },
        {
          t: "Reachability",
          h: "Separate what is present from what is reachable in production.",
          nav: 4,
          title: "Reachable Findings",
          donut: {
            n: 37,
            l: "Findings",
            seg: [
              ["Reachable", 9],
              ["Not reachable", 17],
              ["Needs context", 11],
            ],
          },
          tt: "Entry points reaching weak crypto",
          tops: [
            ["POST /payouts", "#d9363e", 3, "critical"],
            ["POST /login", "#e8a33a", 2, "high"],
            ["GET /export", "#e8a33a", 2, "high"],
            ["/api/* (middleware)", "#006fae", 1, "high"],
            ["cron: settle-daily", "#9dd6fa", 1, "medium"],
          ],
          cols: ["Finding", "Entry point", "Path"],
          rows: [
            ["RSA-1024 signing", "POST /payouts", "Controller → TokenService.sign", "Likely"],
            ["MD5 password hash", "POST /login", "AuthController → hash()", "Confirmed"],
            ["AES-CBC, no MAC", "GET /export", "ExportJob → vault.decrypt", "Likely"],
            ["JWT verify (OSV)", "/api/*", "authMiddleware → verify()", "Likely"],
            ["SHA-1 signature", "—", "Not reached from any route", "Heuristic"],
          ],
        },
        {
          t: "Readiness",
          h: "Understand your post-quantum exposure before planning migration.",
          nav: 1,
          title: "Post-Quantum Readiness",
          tag: "Illustrative",
          donut: {
            n: 214,
            l: "Assets",
            seg: [
              ["Quantum-vulnerable", 96],
              ["Symmetric", 61],
              ["Hashes", 43],
              ["Deprecated", 14],
            ],
          },
          tt: "Long-lived data at risk (HNDL)",
          tops: [
            ["Payout signatures", "#d9363e", 10, "years"],
            ["Customer KYC records", "#d9363e", 7, "years"],
            ["Webhook signatures", "#e8a33a", 2, "years"],
            ["Session tokens", "#9dd6fa", 0, "< 1 yr"],
            ["Build artefacts", "#d2eaf9", 0, "< 1 yr"],
          ],
          cols: ["Asset", "Today", "Migration direction"],
          rows: [
            ["Payout signing", "RSA-1024", "ML-DSA (FIPS 204), via a swappable signer", "Likely"],
            ["Key exchange (TLS)", "ECDHE P-256", "Hybrid ML-KEM (FIPS 203) when supported", "Confirmed"],
            ["Document signatures", "SHA-1 + RSA", "SHA-256 now, then ML-DSA", "Heuristic"],
            ["Stored records", "AES-128-CBC", "AES-256-GCM", "Likely"],
            ["Password storage", "MD5", "Argon2id (not a PQC issue)", "Confirmed"],
          ],
        },
        {
          t: "Reporting",
          h: "Severity-scored reports with evidence, confidence and a fix list.",
          nav: 6,
          title: "Reports",
          donut: {
            n: 37,
            l: "Findings",
            seg: [
              ["Critical", 3],
              ["High", 9],
              ["Medium", 14],
              ["Low", 8],
              ["Info", 3],
            ],
          },
          col2: ["#d9363e", "#ea7a2a", "#e8b923", "#79c5f5", "#9aa3b5"],
          tt: "Confidence mix",
          tops: [
            ["Confirmed", "#006fae", 14, "proved"],
            ["Likely", "#64baf0", 12, "evidence"],
            ["Heuristic", "#9dd6fa", 8, "pattern"],
            ["AI Lead", "#d2eaf9", 3, "hypothesis"],
          ],
          cols: ["Report", "Scope", "Status"],
          rows: [
            ["First scan · payments-api", "412 files · 37 findings", "Delivered", "Confirmed"],
            ["Fix list · sprint 14", "12 prioritised items", "In progress", "Likely"],
            ["Re-scan · PR #111b22", "RSA-1024 removed", "Verified", "Confirmed"],
            ["Expert review · case #0142", "Optional engagement", "Agreed", "Confirmed"],
            ["Re-scan · weekly", "6 repositories", "Scheduled", "Heuristic"],
          ],
        },
      ];
      $("sia-vtabs").innerHTML = V.map((v, i) => `<button role="tab" id="sia-vt${i}" aria-selected="${i === 0}">${v.t}</button>`).join("");
      let vi = 0,
        vtk = 0,
        vpaused = false;
      function donut(d, cols) {
        const tot = d.seg.reduce((a, s) => a + s[1], 0),
          R = 58,
          C = 2 * Math.PI * R;
        let off = 0;
        const arcs = d.seg
          .map((s, k) => {
            const len = (s[1] / tot) * C,
              gap = d.seg.length > 1 ? 3 : 0;
            const a = `<circle cx="75" cy="75" r="${R}" fill="none" stroke="${cols[k]}" stroke-width="12" stroke-dasharray="${Math.max(0, len - gap)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 75 75)" style="opacity:0;animation:siafin .5s ease ${RM ? 0 : 0.15 + k * 0.18}s forwards"/>`;
            off += len;
            return a;
          })
          .join("");
        return `<div class="donut"><svg viewBox="0 0 150 150" role="img" aria-label="${d.n} ${d.l}"><circle cx="75" cy="75" r="${R}" fill="none" stroke="#ecf3f8" stroke-width="12"/>${arcs}<text x="75" y="76" text-anchor="middle" font-size="30" font-weight="500" fill="#091a26" data-n="${d.n}">${RM ? d.n : 0}</text><text x="75" y="98" text-anchor="middle" font-size="12" fill="#56656f">${d.l}</text></svg>
 <div class="lg">${d.seg.map((s, k) => `<div><i style="background:${cols[k]}"></i><span>${s[0]}</span><b style="font-weight:500">${s[1]}</b></div>`).join("")}</div></div>`;
      }
      function vis(i, user) {
        vi = i;
        if (user) vpaused = true;
        clearTimeout(vtk);
        const v = V[i],
          cols = v.col2 || COL;
        V.forEach((_, j) => $("sia-vt" + j).setAttribute("aria-selected", j === i));
        const vh = $("sia-vh");
        vh.classList.remove("fade");
        void vh.offsetWidth;
        vh.classList.add("fade");
        vh.innerHTML = `<h3>${v.t}</h3><p>${v.h}</p>`;
        $("sia-vnav").innerHTML = NAV.map(
          (n, k) =>
            `<a href="#access" class="${k === v.nav ? "on" : ""}" onclick="return false"><svg viewBox="0 0 20 20">${n[1]}</svg>${n[0]}</a>`,
        ).join("");
        const max = Math.max(...v.tops.map((t) => t[2]), 1);
        const m = $("sia-vmain");
        m.classList.remove("fade");
        void m.offsetWidth;
        m.classList.add("fade");
        m.innerHTML = `<h4>${v.title}${v.tag ? `<span class="tag">${v.tag}</span>` : ""}</h4><div class="cards"><div class="cd"><h6>Breakdown<span>+ ⋮</span></h6>${donut(v.donut, cols)}</div>
  <div class="cd"><h6>${v.tt}<span>+ ⋮</span></h6><div class="tops">${v.tops
    .map(
      (t) =>
        `<div><span class="ico" style="background:${t[1]}">${t[0]
          .replace(/[^A-Za-z]/g, "")
          .slice(0, 2)
          .toUpperCase()}</span><span>${t[0]}</span><span class="n">${t[2]}</span><span class="q" style="color:${/weak|critical/.test(t[3]) ? "#d9363e" : /vuln|review|high|years/.test(t[3]) ? "#c46a0c" : "#56656f"}">${t[3]}</span><span class="bar"><s data-w="${(t[2] / max) * 100}"></s></span></div>`,
    )
    .join("")}</div></div></div>
  <table class="tbl"><thead><tr>${v.cols.map((x) => `<th scope="col">${x}</th>`).join("")}<th scope="col">Confidence</th></tr></thead><tbody>${v.rows.map((r, k) => `<tr style="animation-delay:${RM ? 0 : 0.5 + k * 0.1}s"><td><b>${r[0]}</b></td><td><code>${r[1]}</code></td><td><small style="font-size:11.5px;color:#56656f">${r[2]}</small></td><td><span class="cf">${r[3]}</span></td></tr>`).join("")}</tbody></table>`;
        requestAnimationFrame(() =>
          setTimeout(() => m.querySelectorAll(".bar s").forEach((s) => (s.style.width = s.dataset.w + "%")), RM ? 0 : 120),
        );
        const tx = m.querySelector("[data-n]");
        if (tx && !RM) {
          const n = +tx.dataset.n;
          let t0 = 0;
          const f = (t) => {
            t0 = t0 || t;
            const q = Math.min(1, (t - t0) / 1100);
            tx.textContent = Math.round(n * (1 - Math.pow(1 - q, 3)));
            if (q < 1) requestAnimationFrame(f);
          };
          requestAnimationFrame(f);
        }
        if (!RM && !vpaused) vtk = setTimeout(() => vis((vi + 1) % V.length), 8000);
      }
      V.forEach((_, i) => ($("sia-vt" + i).onclick = () => vis(i, true)));
      let vStarted = false;
      new IntersectionObserver(
        (es) => {
          if (es[0].isIntersecting && !vStarted) {
            vStarted = true;
            vis(0);
          }
        },
        { threshold: 0.2 },
      ).observe($("sia-vmain"));
      inv(0);
      ht.forEach(clearTimeout);
      vis(0);
      clearTimeout(vtk);
    }
  }
  s2demo() {
    const box = document.getElementById("s2m");
    if (!box) return;
    const T = document.getElementById("s2t"),
      P = document.getElementById("s2p"),
      CR = document.getElementById("s2cr"),
      root = document.getElementById("s2d");
    let run = 0,
      vis = false;
    const wait = (ms, id) => new Promise((r) => setTimeout(() => r(id === run), ms));
    const add = (h, cls) => {
      const d = document.createElement("div");
      d.className = cls || "s2b";
      d.innerHTML = h;
      box.appendChild(d);
      return d;
    };
    const areas = ["Secrets", "Injection", "AI / LLM", "Auth", "Crypto", "Config", "Dependencies"];
    async function play() {
      const id = ++run;
      box.innerHTML = "";
      T.textContent = "";
      P.style.display = "";
      CR.textContent = "19 credits \u00b7 1 used";
      add("Done \u2014 project <b>Payments API</b> is ready with <code>acme/payments-api</code> connected.");
      if (!(await wait(1400, id))) return;
      P.style.display = "none";
      const msg = "scan acme/payments-api";
      for (let i = 1; i <= msg.length; i++) {
        T.textContent = msg.slice(0, i);
        if (!(await wait(55, id))) return;
      }
      if (!(await wait(450, id))) return;
      T.textContent = "";
      P.style.display = "";
      add(msg, "s2b me");
      if (!(await wait(500, id))) return;
      const w = add('<span class="s2dots"><span></span><span></span><span></span></span>');
      if (!(await wait(900, id))) return;
      w.innerHTML = 'Scanning <code>acme/payments-api</code>\u2026<div id="s2rows" style="margin-top:8px"></div>';
      const rows = w.querySelector("#s2rows");
      for (const a of areas) {
        const r = document.createElement("div");
        r.className = "s2row";
        r.innerHTML = "<span>" + a + "</span><em>checking\u2026</em>";
        rows.appendChild(r);
        if (!(await wait(520, id))) return;
        r.lastChild.textContent = "\u2713 done";
      }
      if (!(await wait(500, id))) return;
      add(
        'Scan complete for <code>acme/payments-api</code>.<ul><li><b class="c">2 critical</b>, <b class="c">7 high</b>, 12 medium, 5 low</li><li>Top issue: hardcoded secret in <code>config/prod.js</code></li><li>Full PDF report is ready to download.</li></ul>',
      );
      CR.textContent = "18 credits \u00b7 2 used";
      if (!(await wait(800, id))) return;
      add("\u2193 payments-api-security-report.pdf", "s2pdf");
      if (!(await wait(6500, id))) return;
      if (vis) play();
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            vis = e.isIntersecting;
            if (vis) {
              play();
            } else {
              run++;
            }
          });
        },
        { threshold: 0.35 },
      ).observe(root);
    } else {
      vis = true;
      play();
    }
  }
  componentDidMount() {
    this.s2demo();
    this.pfInit();
    this.wfInit();
    this.siaInit();
    const zroot = document.getElementById("hs-root");
    this.zf = () => {
      const w = window.innerWidth;
      const z = w < 900 ? 1 : Math.max(0.7, Math.min(1.15, w / 1650));
      zroot.style.zoom = z.toFixed(4);
      zroot.style.setProperty("--z", z.toFixed(4));
    };
    this.zf();
    window.addEventListener("resize", this.zf);
    this.onResize = () => this.fit();
    window.addEventListener("resize", this.onResize);
    const right = document.getElementById("hs-right"),
      left2 = document.getElementById("hs-left2");
    if (window.ResizeObserver) {
      this.ro = new ResizeObserver(this.onResize);
      if (right) this.ro.observe(right);
      if (left2) this.ro.observe(left2);
      const s3 = document.getElementById("hs-stage3");
      if (s3) this.ro.observe(s3);
    }
    // The radar loop starts from the beginning each time it scrolls into view, and rests while off screen.
    (() => {
      const st = document.getElementById("s4-stage");
      if (!st) return;
      const items = Array.from(st.querySelectorAll(".s4-item")),
        tabs = Array.from(document.querySelectorAll(".s4-tab"));
      const DWELL = 10000,
        STEP = 520,
        still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let cur = 0,
        vis = false,
        hold = false,
        el = 0;
      const track = document.getElementById("s4-track"),
        pin = document.getElementById("s4-pin");
      const scrolly = () => false;
      const paint = (frac) => {
        items.forEach((it, k) => it.classList.toggle("on", k === cur && vis));
        if (!vis) items[cur].classList.add("on");
        tabs.forEach((t, k) => {
          t.classList.toggle("s4-act", k === cur);
          const f = t.querySelector(".s4-fill");
          if (!f) return;
          let w = 0;
          if (frac != null) w = k < cur ? 100 : k === cur ? Math.max(0, Math.min(100, (frac * items.length - cur) * 100)) : 0;
          else if (k === cur) w = (el / DWELL) * 100;
          f.style.width = w.toFixed(1) + "%";
        });
      };
      const go = (i, frac) => {
        const n = (i + items.length) % items.length;
        if (n !== cur) {
          cur = n;
          el = 0;
          items.forEach((it) => it.classList.remove("on"));
          void st.offsetWidth;
        }
        paint(frac);
      };
      const size = () => {
        if (!track || !pin || !scrolly()) {
          if (track) track.style.height = "";
          return;
        }
        track.style.height = pin.offsetHeight + STEP * (items.length - 1) + "px";
      };
      const onScroll = () => {
        if (!track || !track.offsetParent || !scrolly()) return;
        const r = track.getBoundingClientRect();
        const Z = parseFloat(document.getElementById("hs-root").style.zoom) || 1;
        const range = r.height - pin.getBoundingClientRect().height;
        if (range <= 0) return;
        const frac = Math.max(0, Math.min(0.9999, (16 * Z - r.top) / range));
        go(Math.floor(frac * items.length), frac);
      };
      tabs.forEach((t, k) =>
        t.addEventListener("click", () => {
          if (track && track.offsetParent && scrolly() && track.offsetHeight > pin.offsetHeight) {
            const tr = track.getBoundingClientRect(),
              Z = parseFloat(document.getElementById("hs-root").style.zoom) || 1;
            const range = tr.height - pin.getBoundingClientRect().height;
            const top = tr.top + window.pageYOffset - 16 * Z + (range * (k + 0.5)) / items.length;
            window.scrollTo({ top, behavior: "smooth" });
          } else go(k);
        }),
      );
      const wrap = document.getElementById("s4-wrap");
      if (wrap) {
        wrap.addEventListener("mouseenter", () => {
          hold = true;
          wrap.classList.add("s4-hold");
        });
        wrap.addEventListener("mouseleave", () => {
          hold = false;
          wrap.classList.remove("s4-hold");
        });
      }
      if (window.IntersectionObserver) {
        // Starts when about half of the whole demo window is on screen (or the window fills half the screen, if it is taller
        // than the screen), rests below that, and plays from the first frame each time it comes back.
        const half = (e) =>
          e.isIntersecting && (e.intersectionRatio >= 0.5 || (e.rootBounds && e.intersectionRect.height >= 0.5 * e.rootBounds.height));
        this.io4 = new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              const was = vis;
              vis = half(e);
              if (vis && !was) {
                el = 0;
                items.forEach((it) => it.classList.remove("on"));
                void st.offsetWidth;
              }
              if (track && track.offsetParent && scrolly()) onScroll();
              else paint();
            });
          },
          { threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1] },
        );
        this.io4.observe(wrap || st);
      } else {
        vis = true;
        paint();
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", () => {
        size();
        onScroll();
      });
      setTimeout(() => {
        size();
        onScroll();
      }, 300);
      this.t4 = setInterval(() => {
        size();
        if (!vis || hold || still || scrolly()) return;
        el += 100;
        if (el >= DWELL) go(cur + 1);
        else paint();
      }, 100);
      if (this.ro) this.ro.observe(st);
    })();
    (() => {
      const s5 = document.getElementById("s5-stage");
      if (!s5) return;
      if (this.ro) this.ro.observe(s5);
      if (window.IntersectionObserver) {
        this.io5 = new IntersectionObserver(
          (es) => {
            es.forEach((e) => s5.classList.toggle("on", e.isIntersecting));
          },
          { threshold: 0.3 },
        );
        this.io5.observe(s5);
      }
    })();
    (() => {
      const PR = { free: ["$0", "\u20b9[0]"], ind: [8, "\u20b9[000]"], team: [35, "\u20b9[000]"], ent: ["Custom", "Custom"] };
      const SUB = {
        m: { free: "forever", ind: "a month", team: "per seat a month, from 3 seats", ent: "annual contract" },
        y: {
          free: "forever",
          ind: "a month, billed yearly",
          team: "per seat a month, billed yearly, from 3 seats",
          ent: "annual contract",
        },
      };
      let bill = "m",
        cur = "usd";
      const paint = () => {
        document.querySelectorAll(".pr-price").forEach((el) => {
          const k = el.dataset.k,
            v = PR[k];
          let s;
          if (cur === "inr") s = v[1];
          else if (typeof v[0] === "number") s = "$" + (bill === "y" ? v[0] * 0.8 : v[0]).toFixed(bill === "y" && (v[0] * 0.8) % 1 ? 2 : 0);
          else s = v[0];
          el.textContent = s;
        });
        document.querySelectorAll(".pr-sub").forEach((el) => {
          el.textContent = SUB[bill][el.dataset.k];
        });
        document.querySelectorAll("#pr-bill .pr-tb").forEach((b) => b.classList.toggle("pr-on", b.dataset.v === bill));
        document.querySelectorAll("#pr-cur .pr-tb").forEach((b) => b.classList.toggle("pr-on", b.dataset.v === cur));
      };
      const bg = document.getElementById("pr-bill"),
        cg = document.getElementById("pr-cur");
      if (bg)
        bg.addEventListener("click", (e) => {
          const b = e.target.closest(".pr-tb");
          if (b) {
            bill = b.dataset.v;
            paint();
          }
        });
      if (cg)
        cg.addEventListener("click", (e) => {
          const b = e.target.closest(".pr-tb");
          if (b) {
            cur = b.dataset.v;
            paint();
          }
        });
    })();

    (() => {
      const root = document.getElementById("hs-root");
      const R = [
        {
          k: "US",
          n: "United States",
          f: "NIST IR 8547 \u00b7 NSA CNSA 2.0",
          m: [
            [2027, "CNSA 2.0 for new national security buys"],
            [2030, "RSA and ECC deprecated"],
            [2035, "RSA and ECC disallowed"],
          ],
        },
        {
          k: "CA",
          n: "Canada",
          f: "Cyber Centre roadmap",
          m: [
            [2026, "Departmental migration plans"],
            [2031, "High-priority systems migrated"],
            [2035, "All systems migrated"],
          ],
        },
        {
          k: "UK",
          n: "United Kingdom",
          f: "NCSC migration timelines",
          m: [
            [2028, "Discovery and migration plan"],
            [2031, "Priority migrations done"],
            [2035, "Full migration to PQC"],
          ],
        },
        {
          k: "EU",
          n: "European Union",
          f: "PQC roadmap \u00b7 DORA \u00b7 CRA",
          m: [
            [2025, "DORA applies"],
            [2026, "Member States start transition"],
            [2027, "Cyber Resilience Act fully applies"],
            [2030, "High-risk use cases on PQC"],
          ],
        },
        {
          k: "AE",
          n: "United Arab Emirates",
          f: "National Encryption Policy",
          m: [
            [2025, "Approved PQC transition plans"],
            ["Now", "Automated crypto inventory"],
          ],
        },
        {
          k: "IN",
          n: "India",
          f: "RBI Q-SAFE \u00b7 SETU framework",
          m: [
            [2027, "Foundations and CBOM"],
            [2028, "High-priority systems migrated"],
            [2029, "Broad PQC adoption"],
          ],
        },
        { k: "AU", n: "Australia", f: "ASD guidance", m: [[2030, "Stop using RSA, DH, ECDH, ECDSA"]] },
      ];
      const NOW = 2026,
        Y0 = 2025,
        YN = 2035;
      const el = (tag, cls, txt) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt != null) e.textContent = txt;
        return e;
      };
      const num = (v) => (typeof v === "number" ? v : null);
      const status = (v) => {
        if (v === "Now") return ["In progress", "a"];
        if (v < NOW) return ["In force", "a"];
        if (v === NOW) return ["This year", "a"];
        return ["Upcoming", "b"];
      };
      const next = (r) => r.m.find((x) => num(x[0]) && x[0] > NOW);
      const last = (r) => {
        const d = r.m.filter((x) => num(x[0]));
        return d.length ? d[d.length - 1] : null;
      };
      const detail = document.getElementById("rg-detail"),
        tb = document.querySelector("#rg-tbl tbody"),
        mx = document.getElementById("rg-matrix");
      let cur = "US";
      const paintDetail = (r) => {
        detail.textContent = "";
        const top = el("div");
        top.style.cssText = "display:flex;align-items:center;gap:10px;margin-bottom:10px";
        top.appendChild(el("span", "rg-code", r.k));
        const h = el("h3", null, r.n);
        h.style.cssText = "margin:0;font-size:24px;font-weight:700;letter-spacing:-.01em;color:#091a26";
        top.appendChild(h);
        detail.appendChild(top);
        const fw = el("div", null, r.f);
        fw.style.cssText = 'font:500 13px "JetBrains Mono",monospace;color:#56656f;margin-bottom:16px';
        detail.appendChild(fw);
        r.m.forEach((x) => {
          const s = status(x[0]);
          const row = el("div", "rg-ms");
          row.appendChild(el("b", null, String(x[0])));
          row.appendChild(el("span", "t", x[1]));
          row.appendChild(el("span", "rg-st " + s[1], s[0]));
          detail.appendChild(row);
        });
      };
      const sel = (k) => {
        cur = k;
        const r = R.find((x) => x.k === k);
        document.querySelectorAll(".rg-reg").forEach((g) => g.classList.toggle("rg-on", g.dataset.k === k));
        tb.querySelectorAll("tr").forEach((tr) => tr.classList.toggle("rg-on", tr.dataset.k === k));
        mx.querySelectorAll("[data-k]").forEach((c) => c.classList.toggle("rg-hon", c.dataset.k === k));
        paintDetail(r);
      };
      R.forEach((r) => {
        const tr = el("tr");
        tr.dataset.k = r.k;
        const td1 = el("td");
        const b = el("button");
        b.type = "button";
        b.appendChild(el("span", "rg-code", r.k));
        b.appendChild(el("span", null, r.n));
        td1.appendChild(b);
        tr.appendChild(td1);
        tr.appendChild(el("td", null, r.f));
        const n = next(r),
          l = last(r);
        const t3 = el("td");
        if (n) {
          t3.appendChild(el("span", "rg-yr", String(n[0])));
          t3.appendChild(document.createTextNode("  " + n[1]));
        } else t3.textContent = "No further dated milestone";
        tr.appendChild(t3);
        const t4 = el("td");
        if (l) {
          t4.appendChild(el("span", "rg-yr", String(l[0])));
          t4.appendChild(document.createTextNode("  " + l[1]));
        } else t4.textContent = "\u2014";
        tr.appendChild(t4);
        tr.addEventListener("click", () => sel(r.k));
        tb.appendChild(tr);
      });
      mx.appendChild(el("div", "rg-h"));
      for (let y = Y0; y <= YN; y++) mx.appendChild(el("div", "rg-h" + (y === NOW ? " rg-now" : ""), String(y)));
      R.forEach((r) => {
        const rl = el("div", "rg-r", r.k + "  " + r.n);
        rl.dataset.k = r.k;
        rl.addEventListener("click", () => sel(r.k));
        mx.appendChild(rl);
        for (let y = Y0; y <= YN; y++) {
          const c = el("div", y === NOW ? "rg-now" : "");
          c.dataset.k = r.k;
          const hit = r.m.filter((x) => x[0] === y || (x[0] === "Now" && y === NOW));
          if (hit.length) {
            const d = el("button", "rg-dot" + (hit.some((x) => x[0] === "Now") ? " g" : ""));
            d.type = "button";
            d.title = hit.map((x) => x[1]).join("; ");
            d.setAttribute("aria-label", r.n + " " + y + ": " + hit.map((x) => x[1]).join("; "));
            d.addEventListener("click", () => sel(r.k));
            c.appendChild(d);
          }
          mx.appendChild(c);
        }
      });
      document.querySelectorAll(".rg-reg").forEach((g) => {
        g.addEventListener("click", () => sel(g.dataset.k));
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            sel(g.dataset.k);
          }
        });
      });
      sel("US");
      // page switching
      const links = document.querySelectorAll("header nav a.nav-link");
      const mark = (reg) =>
        links.forEach((a) => {
          const on = a.getAttribute("href") === (reg ? "#regulations" : "#overview");
          if (on) a.setAttribute("aria-current", "page");
          else a.removeAttribute("aria-current");
          a.style.background = "";
          a.style.fontWeight = on ? "600" : "500";
          a.style.color = on ? "#006fae" : "#56656f";
        });
      const setMode = (reg) => {
        root.classList.toggle("reg-mode", reg);
        mark(reg);
      };
      document.querySelectorAll('a[href^="#"]').forEach((a) =>
        a.addEventListener("click", (e) => {
          const id = a.getAttribute("href").slice(1);
          const target = id && document.getElementById(id);
          if (!target) return;
          e.preventDefault();
          if (id === "regulations") {
            setMode(true);
            window.scrollTo(0, 0);
            return;
          }
          if (id !== "contact") {
            const was = root.classList.contains("reg-mode");
            setMode(false);
            if (was) {
              window.scrollTo(0, 0);
              if (id === "overview") return;
            }
          }
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }),
      );
      if (location.hash === "#regulations") setMode(true);
    })();
    const f3 = document.getElementById("hs-frame3");
    if (f3 && window.IntersectionObserver) {
      this.io3 = new IntersectionObserver(
        (es) => {
          es.forEach((e) => f3.classList.toggle("runA", e.isIntersecting));
        },
        { threshold: 0.3 },
      );
      this.io3.observe(f3);
    }
    const f2 = document.getElementById("hs-frame2");
    if (f2 && window.IntersectionObserver) {
      this.io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => f2.classList.toggle("run", e.isIntersecting));
        },
        { threshold: 0.3 },
      );
      this.io.observe(f2);
    } else if (f2) {
      f2.classList.add("run");
    }
    this.fit();
    // start every animation together so the mascot, lens and beam stay in step
    const sync = () => {
      try {
        document.getAnimations().forEach((a) => {
          a.startTime = 0;
        });
      } catch (e) {}
    };
    sync();
    this.t1 = setTimeout(sync, 400);
    this.t2 = setTimeout(sync, 1500);
  }
  componentWillUnmount() {
    clearInterval(this.t4);
    if (this.io5) this.io5.disconnect();
    if (this.io4) this.io4.disconnect();
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("resize", this.zf);
    if (this.ro) this.ro.disconnect();
    if (this.io) this.io.disconnect();
    clearTimeout(this.t1);
    clearTimeout(this.t2);
  }
  // Sizes the card to the space under the header so it never clips, and keeps it centred beside the heading.
  fit() {
    const hero = document.getElementById("hs-hero"),
      head = document.getElementById("hs-head"),
      right = document.getElementById("hs-right");
    if (!hero || !head || !right) return;
    const h = hero.clientHeight - head.offsetHeight - 28 - 96 - 20;
    const s = Math.max(0.3, Math.min(right.clientWidth / 720, h / 660, 1));
    document.documentElement.style.setProperty("--hs-s", s.toFixed(4));
    document.querySelectorAll(".s4-slot").forEach((el) => {
      el.style.setProperty(
        "--s4s",
        Math.max(
          0.45,
          Math.min(
            el.clientWidth / 930,
            (window.innerHeight / (parseFloat(document.getElementById("hs-root").style.zoom) || 1) - 200) / 552,
            2.1,
          ),
        ).toFixed(4),
      );
      document.documentElement.style.setProperty(
        "--s4h",
        (window.innerHeight / (parseFloat(document.getElementById("hs-root").style.zoom) || 1)).toFixed(1) + "px",
      );
    });
    const st5 = document.getElementById("s5-stage");
    if (st5) st5.style.setProperty("--s5s", Math.max(0.3, Math.min(st5.clientWidth / 720, 1)).toFixed(4));
    const st3 = document.getElementById("hs-stage3");
    if (st3) document.documentElement.style.setProperty("--hs-s3", Math.max(0.3, Math.min(st3.clientWidth / 720, 1)).toFixed(4));
    const left2 = document.getElementById("hs-left2");
    if (left2) document.documentElement.style.setProperty("--hs-s2", Math.max(0.3, Math.min(left2.clientWidth / 920, 1)).toFixed(4));
  }
  renderVals() {
    return {};
  }
}
