"use client";
import { network, theme } from "@/config/site";
import SectionHeading from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import { usePrefersReduced } from "../ui/useReducedMotion";

type N = { id: string; label: string; sub: string; x: number; y: number; color: string };

const nodes: N[] = [
  { id: "isp", label: "Fibre ISP", sub: "WAN 1", x: 90, y: 90, color: theme.violet },
  { id: "star", label: "Starlink", sub: "WAN 2", x: 90, y: 270, color: theme.violet },
  { id: "core", label: "MikroTik Core", sub: "RouterOS · failover", x: 330, y: 180, color: theme.cyan },
  { id: "srv", label: "Server Rack", sub: "ERP · DB · backups", x: 590, y: 70, color: theme.emerald },
  { id: "hot", label: "Hotspot + Billing", sub: "captive portal", x: 590, y: 180, color: theme.cyan },
  { id: "pos", label: "POS Terminals", sub: "tills & kiosks", x: 590, y: 290, color: theme.emerald },
  { id: "ap", label: "Access Points", sub: "guest + staff", x: 790, y: 180, color: theme.violet },
];

const links: [string, string][] = [
  ["isp", "core"], ["star", "core"], ["core", "srv"], ["core", "hot"], ["core", "pos"], ["hot", "ap"],
];

const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
const path = (a: string, b: string) => {
  const A = byId[a], B = byId[b];
  const mx = (A.x + B.x) / 2;
  return `M${A.x},${A.y} C${mx},${A.y} ${mx},${B.y} ${B.x},${B.y}`;
};

export default function Network() {
  const reduced = usePrefersReduced();
  return (
    <section id="network" className="section">
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="infrastructure & network" title={<>{network.title}</>} text={network.text} />
            <Reveal>
              <ul className="space-y-3">
                {network.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-3 font-mono text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald shadow-[0_0_10px_#34D399]" />{b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal>
            <div className="glass relative overflow-hidden rounded-3xl p-3 sm:p-6">
              <div className="absolute inset-0 dot-bg opacity-40" aria-hidden />
              <svg viewBox="0 0 880 360" className="relative w-full" role="img"
                aria-label="Network diagram: two internet uplinks feed a MikroTik core router that serves servers, hotspot billing, POS terminals and access points.">
                <defs>
                  <filter id="glow"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
                </defs>

                {links.map(([a, b]) => (
                  <path key={a + b} d={path(a, b)} fill="none" stroke="rgba(148,163,184,.3)" strokeWidth="1.5" strokeDasharray="4 6" />
                ))}

                {!reduced && links.map(([a, b], i) => (
                  <g key={`p-${a}${b}`} filter="url(#glow)">
                    {[0, 1].map((k) => (
                      <circle key={k} r="3.5" fill={byId[a].id === "core" || byId[a].id === "hot" ? theme.emerald : theme.cyan}>
                        <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${k * 1.3 + i * 0.3}s`} repeatCount="indefinite" path={path(a, b)} />
                      </circle>
                    ))}
                  </g>
                ))}

                {nodes.map((n) => (
                  <g key={n.id} transform={`translate(${n.x},${n.y})`} className="cursor-default">
                    <circle r="26" fill={n.color} opacity=".12" />
                    <circle r="26" fill="#0F1526" stroke={n.color} strokeWidth="1.5" />
                    {!reduced && n.id === "core" && (
                      <circle r="26" fill="none" stroke={n.color} strokeWidth="1.5">
                        <animate attributeName="r" from="26" to="52" dur="2.4s" repeatCount="indefinite" />
                        <animate attributeName="opacity" from=".6" to="0" dur="2.4s" repeatCount="indefinite" />
                      </circle>
                    )}
                    <circle r="5" fill={n.color} />
                    <text y="46" textAnchor="middle" fill="#E2E8F0" fontSize="13" fontWeight="600">{n.label}</text>
                    <text y="62" textAnchor="middle" fill="#94A3B8" fontSize="11" fontFamily="monospace">{n.sub}</text>
                  </g>
                ))}
              </svg>
              <p className="relative mt-2 flex items-center justify-end gap-2 font-mono text-xs text-muted">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald" /> live traffic simulation
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
