/**
 * One draggable Haft-Sin object and its explanation.
 */
import React, { useId } from "react";

export default function HaftsinObject({ id }) {
  const instanceId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const volumeFilterId = `haftsin-volume-${instanceId}`;
  const shapeClipId = `haftsin-shape-${instanceId}`;
  const glossId = `haftsin-gloss-${instanceId}`;
  const clayId = `haftsin-clay-${instanceId}`;
  const leafId = `haftsin-leaf-${instanceId}`;
  const fruitId = `haftsin-fruit-${instanceId}`;
  const metalId = `haftsin-metal-${instanceId}`;
  const ivoryId = `haftsin-ivory-${instanceId}`;
  const glassId = `haftsin-glass-${instanceId}`;
  const syrupId = `haftsin-syrup-${instanceId}`;
  const common = { stroke: "#493b2b", strokeWidth: 1.8, strokeLinejoin: "round", strokeLinecap: "round" };
  let artwork;

  if (id === "sabzeh") artwork = <>
    <path d="M12 43h40l-5 12H17z" fill={`url(#${clayId})`} {...common} />
    <path d="M17 51h30l-1 3H18z" fill="#6c392b" opacity=".58" />
    <ellipse cx="32" cy="43" rx="20" ry="6" fill="#80452f" stroke="#633728" strokeWidth="1.5" />
    <ellipse cx="32" cy="42" rx="16" ry="4" fill="#4a3929" />
    <path d="M18 42c8-8 20-8 28 0" fill={`url(#${leafId})`} />
    <path d="M24 39c-7-8-3-15 3-17 4 6 3 12-3 17m7 0c-2-12 3-20 9-21 2 8-2 16-9 21m2 1c2-9 8-12 13-11-1 7-6 11-13 11" fill={`url(#${leafId})`} stroke="#41643d" strokeWidth="1.5" />
    <path d="M20 47c2 2 4 2 6 2m12 0c2-1 4-2 6-4" fill="none" stroke="#f3c58b" strokeWidth="1.5" opacity=".7" />
  </>;
  else if (id === "samanu") artwork = <>
    <path d="M10 28v13c0 6 10 11 22 11s22-5 22-11V28c-5 6-14 8-22 8s-17-2-22-8" fill={`url(#${clayId})`} {...common} />
    <ellipse cx="32" cy="27" rx="22" ry="9" fill={`url(#${metalId})`} stroke="#75532d" strokeWidth="2" />
    <ellipse cx="32" cy="28" rx="18" ry="6" fill={`url(#${syrupId})`} />
    <path d="M22 27c4-3 15-3 20 0" fill="none" stroke="#b37c34" strokeWidth="2" />
  </>;
  else if (id === "senjed") artwork = <>
    <path d="M20 25c7-8 17-8 24 0" fill="none" stroke="#55733f" strokeWidth="3" />
    <path d="M30 21c-3-6 1-10 7-10 0 6-3 9-7 10" fill="#6c9848" />
    <ellipse cx="21" cy="37" rx="8" ry="11" fill={`url(#${fruitId})`} {...common} />
    <ellipse cx="39" cy="37" rx="8" ry="11" fill={`url(#${fruitId})`} {...common} />
    <ellipse cx="30" cy="46" rx="8" ry="9" fill={`url(#${fruitId})`} {...common} />
    <path d="M18 34c2-3 4-4 6-4m12 4c2-3 4-4 6-4" fill="none" stroke="#d19a70" strokeWidth="1.4" />
  </>;
  else if (id === "sir") artwork = <>
    <path d="M32 17c-4-7 1-11 7-11-1 6-3 9-7 11" fill={`url(#${leafId})`} />
    <path d="M31 19c-8-5-17 2-17 13 0 13 9 22 18 22s18-9 18-22c0-11-9-18-17-13-1 6-1 6-2 0" fill={`url(#${ivoryId})`} {...common} />
    <path d="M32 23v27m-6-25c-5 8-4 17 1 24m11-24c5 8 4 17-1 24" fill="none" stroke="#c6b99f" strokeWidth="1.5" />
  </>;
  else if (id === "sib") artwork = <>
    <path d="M31 19c-2-7 3-11 9-11 0 6-3 10-9 11" fill={`url(#${leafId})`} {...common} />
    <path d="M32 20c-10-8-22 0-20 15 2 14 10 23 20 20 10 3 18-6 20-20 2-15-10-23-20-15" fill={`url(#${fruitId})`} {...common} />
    <path d="M31 23c-4 10-4 20 0 29" fill="none" stroke="#923b34" strokeWidth="1.5" />
    <ellipse cx="22" cy="31" rx="4" ry="7" fill="#e97965" opacity=".75" />
  </>;
  else if (id === "somaq") artwork = <>
    <path d="M13 31h38l-5 18H18z" fill={`url(#${clayId})`} {...common} />
    <ellipse cx="32" cy="31" rx="19" ry="7" fill={`url(#${metalId})`} {...common} />
    <ellipse cx="32" cy="29" rx="14" ry="4.5" fill={`url(#${fruitId})`} />
    <circle cx="23" cy="28" r="1.4" fill="#d5825d" /><circle cx="30" cy="30" r="1.4" fill="#e7b17e" /><circle cx="38" cy="27" r="1.4" fill="#d5825d" />
  </>;
  else if (id === "serkeh") artwork = <>
    <path d="M26 9h12v8l5 5v27c0 4-3 7-7 7h-8c-4 0-7-3-7-7V22l5-5z" fill={`url(#${glassId})`} {...common} />
    <path d="M26 9h12v7H26z" fill={`url(#${metalId})`} {...common} />
    <path d="M22 34h20v14c0 3-2 5-6 5h-8c-4 0-6-2-6-5z" fill={`url(#${syrupId})`} opacity=".9" />
    <path d="M25 25h14" stroke="#fff0bc" strokeWidth="2" opacity=".75" />
  </>;
  else if (id === "mirror") artwork = <>
    <rect x="14" y="7" width="36" height="44" rx="7" fill={`url(#${metalId})`} {...common} />
    <rect x="19" y="12" width="26" height="34" rx="3" fill={`url(#${glassId})`} stroke="#795d31" strokeWidth="1.5" />
    <path d="m22 37 18-19m-14 23 17-17" stroke="#fff" strokeWidth="2" opacity=".75" />
    <path d="M25 52h14l4 5H21z" fill={`url(#${metalId})`} {...common} />
    <circle cx="32" cy="8" r="3" fill="#f4dc9e" />
  </>;
  else if (id === "candles") artwork = <>
    <path d="M18 27h11v25H18zm17-6h11v31H35z" fill={`url(#${ivoryId})`} {...common} />
    <path d="M23 27c-7-8 1-12 1-18 7 6 8 12 1 18m16-6c-7-8 1-12 1-18 7 6 8 12 1 18" fill="#e3a23d" stroke="#a76b2c" strokeWidth="1.5" />
    <path d="M14 52h19l-3 5H17zm17 0h19l-3 5H34z" fill={`url(#${metalId})`} {...common} />
  </>;
  else if (id === "eggs") artwork = <>
    <ellipse cx="20" cy="39" rx="9" ry="13" fill={`url(#${ivoryId})`} {...common} />
    <ellipse cx="33" cy="34" rx="9" ry="13" fill={`url(#${fruitId})`} {...common} />
    <ellipse cx="45" cy="40" rx="8" ry="12" fill={`url(#${leafId})`} {...common} />
    <path d="M13 39h14m-1-8 14 7m-6 7 12-4" stroke="#bd8c51" strokeWidth="1.5" />
    <circle cx="20" cy="39" r="2" fill="#bd8c51" /><circle cx="33" cy="34" r="2" fill="#bd8c51" /><circle cx="45" cy="40" r="2" fill="#bd8c51" />
  </>;
  else if (id === "goldfish") artwork = <>
    <path d="M11 24h42l-4 25c-1 6-7 9-17 9s-16-3-17-9z" fill={`url(#${glassId})`} fillOpacity=".78" stroke="#56756e" strokeWidth="2" />
    <path d="M13 31h38" stroke="#6b9f9e" strokeWidth="2" />
    <ellipse cx="31" cy="40" rx="10" ry="6" fill={`url(#${fruitId})`} stroke="#9e5429" strokeWidth="1.5" />
    <path d="m21 40-7-6v12zm10-6 5-5 4 7m-9 10 5 5 4-7" fill={`url(#${fruitId})`} stroke="#9e5429" strokeWidth="1.4" />
    <circle cx="36" cy="39" r="1.3" fill="#25261f" />
  </>;
  else if (id === "coins") artwork = <>
    <ellipse cx="28" cy="48" rx="18" ry="7" fill={`url(#${metalId})`} {...common} />
    <path d="M10 40v8c0 4 8 7 18 7s18-3 18-7v-8" fill={`url(#${metalId})`} {...common} />
    <ellipse cx="28" cy="40" rx="18" ry="7" fill={`url(#${metalId})`} {...common} />
    <ellipse cx="39" cy="28" rx="14" ry="6" fill={`url(#${metalId})`} {...common} />
    <path d="M25 21v7c0 3 6 6 14 6s14-3 14-6v-7" fill={`url(#${metalId})`} {...common} />
    <ellipse cx="39" cy="21" rx="14" ry="6" fill={`url(#${metalId})`} {...common} />
    <circle cx="39" cy="21" r="3" fill="none" stroke="#a57832" strokeWidth="1.3" />
  </>;
  else if (id === "hyacinth") artwork = <>
    <path d="M18 45h28l-4 13H22z" fill={`url(#${clayId})`} {...common} />
    <path d="M32 45V16m0 22c-11-8-13-1-10 5 5 1 8-1 10-5m0-7c9-8 13-2 10 4-4 2-8 1-10-4" fill="none" stroke={`url(#${leafId})`} strokeWidth="3" />
    <g fill="#8d68a9" stroke="#5d4778" strokeWidth="1"><circle cx="31" cy="13" r="5"/><circle cx="25" cy="18" r="5"/><circle cx="37" cy="19" r="5"/><circle cx="31" cy="23" r="5"/><circle cx="25" cy="28" r="4"/><circle cx="37" cy="28" r="4"/></g>
    <circle cx="31" cy="20" r="3" fill="#e3c36f" />
  </>;
  else artwork = <>
    <path d="M9 15h22c4 0 6 2 6 5v34H15c-4 0-6-2-6-5z" fill={`url(#${leafId})`} {...common} />
    <path d="M55 15H35c-4 0-6 2-6 5v34h20c4 0 6-2 6-5z" fill={`url(#${ivoryId})`} {...common} />
    <path d="M35 21v33M15 22h13m-13 6h13m-13 6h11m13-12h13m-13 6h13m-13 6h11" stroke="#bb985a" strokeWidth="1.5" />
    <path d="M9 15v39c2 4 5 5 9 5h33c4 0 6-2 6-5V15" fill="none" stroke="#bd9553" strokeWidth="2" />
  </>;

  return (
    <svg className="haftsin-item-icon" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <defs>
        <filter id={volumeFilterId} x="-35%" y="-35%" width="170%" height="190%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="alpha" />
          <feSpecularLighting in="alpha" surfaceScale="6" specularConstant=".7" specularExponent="16" lightingColor="#fff" result="light">
            <fePointLight x="-30" y="-42" z="78" />
          </feSpecularLighting>
          <feComposite in="light" in2="SourceAlpha" operator="in" result="highlight" />
          <feComposite in="SourceGraphic" in2="highlight" operator="arithmetic" k1="0" k2="1" k3=".48" k4="0" result="lit" />
          <feDropShadow in="SourceAlpha" dx="2" dy="4" stdDeviation="1.8" floodColor="#291c12" floodOpacity=".38" result="shadow" />
          <feMerge><feMergeNode in="shadow" /><feMergeNode in="lit" /></feMerge>
        </filter>
        <linearGradient id={clayId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9aa70" />
          <stop offset=".38" stopColor="#bd704e" />
          <stop offset=".78" stopColor="#874732" />
          <stop offset="1" stopColor="#542b24" />
        </linearGradient>
        <linearGradient id={leafId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b6cc71" />
          <stop offset=".45" stopColor="#648d42" />
          <stop offset="1" stopColor="#315b35" />
        </linearGradient>
        <linearGradient id={fruitId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffad72" />
          <stop offset=".35" stopColor="#dc4a3e" />
          <stop offset="1" stopColor="#852833" />
        </linearGradient>
        <linearGradient id={metalId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff0b2" />
          <stop offset=".32" stopColor="#e2b953" />
          <stop offset=".72" stopColor="#b17a32" />
          <stop offset="1" stopColor="#78502a" />
        </linearGradient>
        <linearGradient id={ivoryId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fffdf1" />
          <stop offset=".5" stopColor="#e5d8bb" />
          <stop offset="1" stopColor="#998a70" />
        </linearGradient>
        <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#effffb" stopOpacity=".95" />
          <stop offset=".42" stopColor="#98d1ca" stopOpacity=".62" />
          <stop offset="1" stopColor="#4a8f8e" stopOpacity=".78" />
        </linearGradient>
        <linearGradient id={syrupId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4d276" />
          <stop offset=".55" stopColor="#c48637" />
          <stop offset="1" stopColor="#774526" />
        </linearGradient>
        <clipPath id={shapeClipId}><g>{artwork}</g></clipPath>
        <radialGradient id={glossId} cx="25%" cy="12%" r="88%">
          <stop offset="0" stopColor="#fff" stopOpacity=".52" />
          <stop offset=".42" stopColor="#fff" stopOpacity=".1" />
          <stop offset="1" stopColor="#1c1712" stopOpacity=".2" />
        </radialGradient>
      </defs>
      <ellipse cx="32" cy="57" rx="18" ry="3" fill="#302218" opacity=".18" />
      <g transform="translate(2 8)" style={{ filter: "brightness(.32) saturate(.78)" }}>{artwork}</g>
      <g filter={`url(#${volumeFilterId})`}>{artwork}</g>
      <rect width="64" height="64" fill={`url(#${glossId})`} clipPath={`url(#${shapeClipId})`} />
    </svg>
  );
}
