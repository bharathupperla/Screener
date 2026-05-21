// Radar scanner visual — cinematic centerpiece for the hero
// Pure CSS + SVG. No three.js needed to feel premium.

const { useEffect, useRef, useState } = React;

function RadarScanner({ active = false, size = 460 }) {
  // active = scanning state (faster sweep)
  // Dots represent universe constituents being scanned. A few "blips" highlight passing tickers.
  const dots = React.useMemo(() => {
    const list = [];
    // Pseudo-random but stable layout
    const seeds = [
      [0.22, 0.31], [0.78, 0.24], [0.41, 0.18], [0.62, 0.42], [0.35, 0.62],
      [0.71, 0.59], [0.18, 0.71], [0.55, 0.78], [0.84, 0.74], [0.28, 0.48],
      [0.49, 0.31], [0.66, 0.18], [0.82, 0.46], [0.14, 0.44], [0.31, 0.84],
      [0.74, 0.86], [0.46, 0.55], [0.58, 0.66], [0.39, 0.41], [0.69, 0.34],
    ];
    seeds.forEach(([x, y], i) => {
      const cx = x * 100;
      const cy = y * 100;
      const dx = cx - 50;
      const dy = cy - 50;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist > 47) return;
      list.push({ x: cx, y: cy, size: 1.2 + (i % 3) * 0.4, hot: i % 7 === 0 });
    });
    return list;
  }, []);

  return (
    <div className="radar-wrap float-y" style={{ maxWidth: size }}>
      {/* Outer ambient glow */}
      <div style={{
        position: 'absolute', inset: '-12%',
        background: 'radial-gradient(circle at center, rgba(94,234,212,0.18), transparent 60%)',
        filter: 'blur(20px)', pointerEvents: 'none',
      }} />

      {/* SVG base — concentric rings, crosshairs, ticks */}
      <svg viewBox="0 0 200 200" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <radialGradient id="rdr-disc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(94, 234, 212, 0.10)" />
            <stop offset="65%" stopColor="rgba(13, 17, 23, 0.4)" />
            <stop offset="100%" stopColor="rgba(5, 7, 10, 0.0)" />
          </radialGradient>
          <linearGradient id="rdr-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(94, 234, 212, 0.5)" />
            <stop offset="100%" stopColor="rgba(94, 234, 212, 0.1)" />
          </linearGradient>
        </defs>

        {/* Disc */}
        <circle cx="100" cy="100" r="92" fill="url(#rdr-disc)" />

        {/* Concentric rings */}
        {[92, 74, 56, 38, 20].map((r, i) => (
          <circle key={r} cx="100" cy="100" r={r}
            fill="none"
            stroke="url(#rdr-ring)"
            strokeWidth={i === 0 ? 1 : 0.5}
            strokeDasharray={i === 0 ? "0" : "1 3"}
            opacity={1 - i * 0.12}
          />
        ))}

        {/* Crosshair */}
        <line x1="6" y1="100" x2="194" y2="100" stroke="rgba(94,234,212,0.18)" strokeWidth="0.4" strokeDasharray="2 3" />
        <line x1="100" y1="6" x2="100" y2="194" stroke="rgba(94,234,212,0.18)" strokeWidth="0.4" strokeDasharray="2 3" />

        {/* Tick marks at edge */}
        {Array.from({ length: 24 }).map((_, i) => {
          const angle = (i / 24) * Math.PI * 2;
          const x1 = 100 + Math.cos(angle) * 92;
          const y1 = 100 + Math.sin(angle) * 92;
          const len = i % 3 === 0 ? 4 : 2;
          const x2 = 100 + Math.cos(angle) * (92 + len);
          const y2 = 100 + Math.sin(angle) * (92 + len);
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(94,234,212,0.4)" strokeWidth="0.6" />;
        })}

        {/* Center node */}
        <circle cx="100" cy="100" r="2.2" fill="#5EEAD4" />
        <circle cx="100" cy="100" r="5" fill="none" stroke="rgba(94,234,212,0.5)" strokeWidth="0.5" />

        {/* Universe dots */}
        {dots.map((d, i) => (
          <g key={i}>
            <circle cx={d.x * 2} cy={d.y * 2} r={d.size}
              fill={d.hot ? "#5EEAD4" : "rgba(180, 200, 215, 0.55)"}
              opacity={d.hot ? 1 : 0.7}
            >
              {d.hot && (
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.2s" repeatCount="indefinite" />
              )}
            </circle>
            {d.hot && (
              <circle cx={d.x * 2} cy={d.y * 2} r={d.size + 3}
                fill="none" stroke="rgba(94,234,212,0.4)" strokeWidth="0.4">
                <animate attributeName="r" values={`${d.size};${d.size + 6};${d.size}`} dur="2.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.6;0;0.6" dur="2.4s" repeatCount="indefinite" />
              </circle>
            )}
          </g>
        ))}
      </svg>

      {/* Rotating sweep on top */}
      <div className={`radar-sweep ${active ? 'fast' : ''}`} />

      {/* Corner HUD labels */}
      <div style={{
        position: 'absolute', top: 6, left: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: '0.15em',
        color: 'rgba(94, 234, 212, 0.7)',
      }}>
        SCAN.MTRX/01
      </div>
      <div style={{
        position: 'absolute', top: 6, right: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: '0.15em',
        color: 'rgba(94, 234, 212, 0.7)',
      }}>
        {active ? "● ACTIVE" : "● STANDBY"}
      </div>
      <div style={{
        position: 'absolute', bottom: 6, left: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: '0.15em',
        color: 'rgba(180, 200, 215, 0.5)',
      }}>
        N — 500
      </div>
      <div style={{
        position: 'absolute', bottom: 6, right: 10,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 10, letterSpacing: '0.15em',
        color: 'rgba(180, 200, 215, 0.5)',
      }}>
        Δ {active ? "scanning" : "idle"}
      </div>
    </div>
  );
}

// Loading state — full panel with rotating message and skeletons
function ScannerLoadingState({ messages, market }) {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % messages.length), 1100);
    return () => clearInterval(t);
  }, [messages.length]);

  return (
    <div className="reveal" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 360px) 1fr', gap: 28, alignItems: 'start' }}>
      <div>
        <RadarScanner active size={360} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <div className="eyebrow" style={{ color: 'var(--teal)' }}>
            <span className="dot dot-pulse" style={{ display: 'inline-block', marginRight: 8, verticalAlign: 'middle' }} />
            Scanning {market} universe
          </div>
          <div className="font-display" style={{ fontSize: 36, fontWeight: 500, marginTop: 12, lineHeight: 1.1 }}>
            {messages[idx]}<span style={{ color: 'var(--teal)' }}>…</span>
          </div>
          <div className="font-mono" style={{ color: 'var(--text-mute)', fontSize: 12, marginTop: 10, letterSpacing: '0.06em' }}>
            STEP {String(idx + 1).padStart(2, '0')} / {String(messages.length).padStart(2, '0')}
            <span style={{ marginLeft: 14 }}>● PIPELINE ENGAGED</span>
          </div>
        </div>

        {/* Indeterminate bar */}
        <div style={{ height: 3, borderRadius: 999, background: 'rgba(255,255,255,0.04)', overflow: 'hidden', position: 'relative' }}>
          <div style={{
            position: 'absolute', height: '100%', width: '32%',
            background: 'linear-gradient(90deg, transparent, rgba(94,234,212,0.9), transparent)',
            animation: 'indet 1.6s ease-in-out infinite',
            borderRadius: 999,
          }} />
          <style>{`@keyframes indet { 0% { left: -32%; } 100% { left: 100%; } }`}</style>
        </div>

        {/* Step list */}
        <div style={{ display: 'grid', gap: 8, marginTop: 4 }}>
          {messages.map((m, i) => {
            const done = i < idx;
            const live = i === idx;
            return (
              <div key={m} className="font-mono" style={{
                display: 'flex', alignItems: 'center', gap: 12,
                fontSize: 12, letterSpacing: '0.04em',
                color: done ? 'var(--text-soft)' : live ? 'var(--teal)' : 'var(--text-dim)',
                transition: 'color 0.3s ease',
              }}>
                <span style={{
                  width: 14, display: 'inline-flex', justifyContent: 'center',
                }}>
                  {done ? '✓' : live ? '▸' : '·'}
                </span>
                <span>{m}</span>
                {live && (
                  <span style={{ marginLeft: 'auto', display: 'flex', gap: 3 }}>
                    {[0,1,2].map(d => (
                      <span key={d} style={{
                        width: 3, height: 3, borderRadius: 999, background: 'var(--teal)',
                        animation: `blink 1.2s ${d * 0.18}s ease-in-out infinite`,
                      }} />
                    ))}
                  </span>
                )}
              </div>
            );
          })}
          <style>{`@keyframes blink { 0%,100% { opacity: 0.2; } 50% { opacity: 1; } }`}</style>
        </div>

        {/* Skeleton preview of upcoming cards */}
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {[0,1,2].map(i => (
            <div key={i} className="glass-soft" style={{ padding: 14, display: 'grid', gap: 10 }}>
              <div className="skeleton" style={{ height: 10, width: '40%' }} />
              <div className="skeleton" style={{ height: 22, width: '70%' }} />
              <div className="skeleton" style={{ height: 8, width: '90%' }} />
              <div className="skeleton" style={{ height: 8, width: '60%' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

window.MM_VISUAL = { RadarScanner, ScannerLoadingState };
