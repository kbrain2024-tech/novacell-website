/* 천기 (CHUNGI) Kinetic Astrolabe Logo Component
 * - 조선 혼천의 + 대육임 천반(시계)·8대 운명학 궤도(반시계) 2중 회전 60fps GPU 애니메이션
 * - 사용법: <div class="chungi-kinetic" data-size="hero|md|header" data-logo="/assets/chungi-logo.png"></div>
 */
(function () {
  const STYLE_ID = "chungi-kinetic-logo-styles";
  if (!document.getElementById(STYLE_ID)) {
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      @keyframes chungiSpinCW {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
      @keyframes chungiSpinCCW {
        from { transform: rotate(360deg); }
        to { transform: rotate(0deg); }
      }
      @keyframes chungiBreathe {
        0%, 100% {
          box-shadow:
            0 0 0 1.5px rgba(240, 190, 107, 0.78),
            0 0 22px rgba(240, 190, 107, 0.32),
            0 0 46px rgba(56, 189, 248, 0.16);
        }
        50% {
          box-shadow:
            0 0 0 2px rgba(253, 230, 138, 0.96),
            0 0 34px rgba(240, 190, 107, 0.56),
            0 0 64px rgba(56, 189, 248, 0.28);
        }
      }
      @keyframes chungiNodeGlow {
        0%, 100% { opacity: 0.65; }
        50% { opacity: 1; }
      }

      .chungi-kinetic {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        user-select: none;
        cursor: pointer;
      }
      .chungi-kinetic[data-size="hero"]   { width: 256px; height: 256px; }
      .chungi-kinetic[data-size="md"]     { width: 132px; height: 132px; }
      .chungi-kinetic[data-size="header"] { width: 48px;  height: 48px;  }

      .chungi-kinetic-svg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        overflow: visible;
        pointer-events: none;
      }
      .chungi-ring-outer {
        transform-origin: 140px 140px;
        animation: chungiSpinCW 34s linear infinite;
      }
      .chungi-ring-mid {
        transform-origin: 140px 140px;
        animation: chungiSpinCCW 22s linear infinite;
      }
      .chungi-ring-inner {
        transform-origin: 140px 140px;
        animation: chungiSpinCW 14s linear infinite;
      }
      .chungi-oracle-dot {
        animation: chungiNodeGlow 3.2s ease-in-out infinite;
      }

      /* 호버 / 터치 시 "천기 발동" 가속 + 광채 증폭 */
      .chungi-kinetic:hover .chungi-ring-outer,
      .chungi-kinetic.active .chungi-ring-outer { animation-duration: 9s; }
      .chungi-kinetic:hover .chungi-ring-mid,
      .chungi-kinetic.active .chungi-ring-mid { animation-duration: 6s; }
      .chungi-kinetic:hover .chungi-ring-inner,
      .chungi-kinetic.active .chungi-ring-inner { animation-duration: 4s; }

      .chungi-core {
        position: relative;
        z-index: 2;
        border-radius: 50%;
        overflow: hidden;
        background: #061226;
        border: 2px solid rgba(240, 190, 107, 0.85);
        animation: chungiBreathe 3.8s ease-in-out infinite;
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }
      .chungi-kinetic[data-size="hero"]   .chungi-core { width: 132px; height: 132px; }
      .chungi-kinetic[data-size="md"]     .chungi-core { width: 72px;  height: 72px;  }
      .chungi-kinetic[data-size="header"] .chungi-core { width: 32px;  height: 32px; border-width: 1.4px; }

      .chungi-kinetic:hover .chungi-core {
        transform: scale(1.05);
      }
      .chungi-core img {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      @media (prefers-reduced-motion: reduce) {
        .chungi-ring-outer, .chungi-ring-mid, .chungi-ring-inner, .chungi-core, .chungi-oracle-dot {
          animation: none !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function buildSvg(isHeader) {
    const uid = "cg" + Math.random().toString(36).slice(2, 8);
    // 12 outer celestial branch ticks (천반 12지 눈금)
    let ticks12 = "";
    for (let i = 0; i < 12; i++) {
      const deg = i * 30;
      const rad = (deg * Math.PI) / 180;
      const r1 = i % 3 === 0 ? 116 : 122;
      const r2 = i % 3 === 0 ? 135 : 131;
      const x1 = (140 + r1 * Math.cos(rad)).toFixed(1);
      const y1 = (140 + r1 * Math.sin(rad)).toFixed(1);
      const x2 = (140 + r2 * Math.cos(rad)).toFixed(1);
      const y2 = (140 + r2 * Math.sin(rad)).toFixed(1);
      const sw = i % 3 === 0 ? (isHeader ? 3.2 : 2.1) : (isHeader ? 1.8 : 1.1);
      const op = i % 3 === 0 ? 0.85 : 0.42;
      ticks12 += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#f0be6b" stroke-width="${sw}" stroke-opacity="${op}" stroke-linecap="round"/>`;
    }

    // 8 golden oracle planet nodes (8대 운명학 궤도 노드)
    let nodes8 = "";
    for (let i = 0; i < 8; i++) {
      const rad = ((i * 45) * Math.PI) / 180;
      const cx = (140 + 102 * Math.cos(rad)).toFixed(1);
      const cy = (140 + 102 * Math.sin(rad)).toFixed(1);
      const r = isHeader ? 4.2 : (i % 2 === 0 ? 3.6 : 2.4);
      const fill = i % 2 === 0 ? "#fde68a" : "#38bdf8";
      nodes8 += `<circle class="chungi-oracle-dot" style="animation-delay:${(i * 0.4).toFixed(1)}s" cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
    }

    return `
      <svg class="chungi-kinetic-svg" viewBox="0 0 280 280" aria-hidden="true">
        <defs>
          <linearGradient id="${uid}-gold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fde68a" stop-opacity="0.95"/>
            <stop offset="50%" stop-color="#f0be6b" stop-opacity="0.55"/>
            <stop offset="100%" stop-color="#c9923a" stop-opacity="0.05"/>
          </linearGradient>
          <linearGradient id="${uid}-cyan" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.85"/>
            <stop offset="60%" stop-color="#f0be6b" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <!-- Layer 1: Outer Celestial 12-Branch Astrolabe Ring (Clockwise) -->
        <g class="chungi-ring-outer">
          <circle cx="140" cy="140" r="126" fill="none" stroke="rgba(240,190,107,0.22)" stroke-width="${isHeader ? 2.2 : 1.2}"/>
          <circle cx="140" cy="140" r="126" fill="none" stroke="url(#${uid}-gold)" stroke-width="${isHeader ? 4.2 : 2.6}" stroke-dasharray="92 260 54 385" stroke-linecap="round"/>
          ${ticks12}
        </g>

        <!-- Layer 2: Middle 8-Oracle Orbital Ring (Counter-Clockwise) -->
        <g class="chungi-ring-mid">
          <circle cx="140" cy="140" r="102" fill="none" stroke="rgba(240,190,107,0.20)" stroke-width="${isHeader ? 2 : 1}" stroke-dasharray="5 7"/>
          <circle cx="140" cy="140" r="102" fill="none" stroke="url(#${uid}-cyan)" stroke-width="${isHeader ? 3.6 : 2.2}" stroke-dasharray="110 530" stroke-linecap="round"/>
          ${nodes8}
        </g>

        <!-- Layer 3: Inner Precision Scanner Halo (Fast Clockwise) -->
        <g class="chungi-ring-inner">
          <circle cx="140" cy="140" r="82" fill="none" stroke="rgba(253,230,138,0.34)" stroke-width="${isHeader ? 2.5 : 1.4}" stroke-dasharray="36 90 18 110 48 214" stroke-linecap="round"/>
        </g>
      </svg>
    `;
  }

  function mountAll() {
    document.querySelectorAll(".chungi-kinetic:not([data-mounted])").forEach((el) => {
      const size = el.getAttribute("data-size") || "hero";
      const logoSrc = el.getAttribute("data-logo") || "/assets/chungi-logo.png";
      const isHeader = size === "header";
      el.setAttribute("data-mounted", "1");
      el.innerHTML =
        buildSvg(isHeader) +
        `<div class="chungi-core"><img src="${logoSrc}" alt="천기 (CHUNGI) 공식 엠블럼" /></div>`;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }
  window.mountChungiKineticLogos = mountAll;
})();
