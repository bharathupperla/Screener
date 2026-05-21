// Results components: summary, funnel, top cards, table, empty, error
const { useEffect: useEff, useState: useS, useRef: useR } = React;

// Animated number counter
function useCounter(target, duration = 900) {
  const [val, setVal] = useS(0);
  useEff(() => {
    let raf;
    const start = performance.now();
    const from = 0;
    const to = Number(target) || 0;
    const ease = (t) => 1 - Math.pow(1 - t, 3);
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      setVal(Math.round(from + (to - from) * ease(t)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

function Sparkline({ data, color = "#5EEAD4", width = 120, height = 32 }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const stepX = width / (data.length - 1);
  const pts = data.map((v, i) => `${(i * stepX).toFixed(1)},${(height - ((v - min) / range) * height).toFixed(1)}`);
  const path = "M" + pts.join(" L");
  const area = `M0,${height} L${pts.join(" L")} L${width},${height} Z`;
  const id = React.useMemo(() => "sp-" + Math.random().toString(36).slice(2, 8), []);
  return (
    <svg className="sparkline" width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} stroke="none" />
      <path d={path} stroke={color} strokeWidth="1.6" />
    </svg>
  );
}

function ResultsSummary({ summary, market }) {
  const scanned = useCounter(summary.scanned, 800);
  const vol = useCounter(summary.volPass, 900);
  const rsi = useCounter(summary.rsiPass, 1000);
  const pe = useCounter(summary.pePass, 1100);

  const cards = [
    { label: "Universe scanned",  value: scanned, sub: market === "India" ? "Nifty 500 sample" : "Custom tickers", glyph: "◯", accent: "#9CB0C2" },
    { label: "Volume pass",       value: vol,     sub: "Relative volume > 2.0×", glyph: "▲", accent: "#5EEAD4" },
    { label: "RSI pass",          value: rsi,     sub: "RSI(14) above 50",       glyph: "≋", accent: "#67E8F9" },
    { label: "P/E pass",          value: pe,      sub: "P/E ratio under 20",     glyph: "◆", accent: "#A78BFA" },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 14 }}>
      {cards.map((c, i) => (
        <div key={c.label} className="glass reveal lift" style={{
          padding: '18px 18px 16px', display: 'flex', flexDirection: 'column', gap: 12,
          animationDelay: `${i * 80}ms`, position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: `radial-gradient(420px 120px at 0% 0%, ${c.accent}15, transparent 60%)`,
            pointerEvents: 'none',
          }} />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="eyebrow">{c.label}</div>
            <div className="font-mono" style={{ color: c.accent, fontSize: 14 }}>{c.glyph}</div>
          </div>
          <div className="font-display" style={{ fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, color: 'var(--text)' }}>
            {c.value}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-mute)' }}>{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

function Funnel({ summary }) {
  const steps = [
    { label: "Universe",   value: summary.scanned, hint: "constituents loaded",       color: "#9CB0C2" },
    { label: "Volume",     value: summary.volPass, hint: "vol ratio > 2.0×",          color: "#5EEAD4" },
    { label: "Momentum",   value: summary.rsiPass, hint: "RSI(14) > 50",              color: "#67E8F9" },
    { label: "Valuation",  value: summary.pePass,  hint: "P/E < 20",                  color: "#A78BFA" },
  ];
  const max = steps[0].value;

  return (
    <div className="glass reveal" style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 18 }}>
        <div>
          <div className="eyebrow">Signal funnel</div>
          <div className="font-display" style={{ fontSize: 22, marginTop: 4 }}>
            How the universe narrows
          </div>
        </div>
        <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)', letterSpacing: '0.1em' }}>
          {summary.scanned} → {summary.pePass} candidates
        </div>
      </div>

      <div style={{ display: 'grid', gap: 14 }}>
        {steps.map((s, i) => {
          const pct = (s.value / max) * 100;
          const prevPct = i === 0 ? 100 : (steps[i - 1].value / max) * 100;
          const drop = i === 0 ? null : steps[i - 1].value - s.value;
          return (
            <div key={s.label} style={{ display: 'grid', gridTemplateColumns: '120px 1fr 180px', alignItems: 'center', gap: 14 }}>
              <div>
                <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                  {String(i + 1).padStart(2, '0')} · {s.label}
                </div>
                <div className="font-display" style={{ fontSize: 28, lineHeight: 1.1, marginTop: 4 }}>
                  {s.value}
                </div>
              </div>

              <div style={{ position: 'relative', height: 44 }}>
                {/* Track */}
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: 8,
                }} />
                {/* Filled bar */}
                <div className="reveal" style={{
                  position: 'absolute', top: 0, bottom: 0, left: 0,
                  width: `${pct}%`,
                  background: `linear-gradient(90deg, ${s.color}38, ${s.color}10)`,
                  border: `1px solid ${s.color}55`,
                  borderRadius: 8,
                  boxShadow: `0 0 24px -8px ${s.color}88, inset 0 1px 0 ${s.color}22`,
                  animationDelay: `${i * 100 + 100}ms`,
                }}>
                  <div style={{
                    position: 'absolute', inset: 0, borderRadius: 8,
                    background: `linear-gradient(90deg, transparent 60%, ${s.color}25)`,
                  }} />
                  <div className="font-mono" style={{
                    position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                    fontSize: 11, color: s.color, letterSpacing: '0.08em',
                  }}>
                    {((s.value / summary.scanned) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 12, color: 'var(--text-soft)' }}>{s.hint}</div>
                {drop !== null && (
                  <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-mute)', marginTop: 3, letterSpacing: '0.08em' }}>
                    – {drop} filtered out
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function MomentumBar({ value, color = "#5EEAD4" }) {
  return (
    <div style={{ width: '100%' }}>
      <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 999, overflow: 'hidden' }}>
        <div style={{
          width: `${value}%`, height: '100%',
          background: `linear-gradient(90deg, ${color}55, ${color})`,
          borderRadius: 999, boxShadow: `0 0 10px ${color}88`,
        }} />
      </div>
    </div>
  );
}

function TopResultCard({ r, isHero }) {
  return (
    <div className="glass reveal lift" style={{
      padding: isHero ? '22px 22px 20px' : '20px',
      position: 'relative', overflow: 'hidden',
      border: isHero ? '1px solid rgba(94, 234, 212, 0.4)' : '1px solid var(--border)',
      boxShadow: isHero
        ? '0 0 0 1px rgba(94, 234, 212, 0.1) inset, 0 30px 70px -30px rgba(94, 234, 212, 0.3), 0 0 40px -10px rgba(94, 234, 212, 0.3)'
        : undefined,
      animationDelay: `${r.rank * 90}ms`,
    }}>
      {isHero && (
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(500px 200px at 100% 0%, rgba(94, 234, 212, 0.12), transparent 65%)',
          pointerEvents: 'none',
        }} />
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="font-mono" style={{
              padding: '3px 8px',
              border: '1px solid rgba(94, 234, 212, 0.4)',
              borderRadius: 6,
              fontSize: 10.5,
              letterSpacing: '0.16em',
              color: 'var(--teal)',
              background: 'rgba(94, 234, 212, 0.06)',
            }}>
              RANK · {String(r.rank).padStart(2, '0')}
            </div>
            <span className="badge-teal">Momentum Candidate</span>
          </div>

          <div>
            <div className="font-display" style={{ fontSize: isHero ? 40 : 30, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1 }}>
              {r.ticker}
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-mute)', marginTop: 4 }}>
              {r.name} · <span style={{ color: 'var(--text-soft)' }}>{r.sector}</span>
            </div>
          </div>
        </div>

        <Sparkline data={r.spark} width={isHero ? 140 : 100} height={isHero ? 40 : 32} />
      </div>

      {/* Metric grid */}
      <div style={{
        marginTop: 18,
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 12,
        padding: '14px 0',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}>
        {[
          { label: 'Price', value: `$${r.price.toFixed(2)}` },
          { label: 'P/E',   value: r.pe.toFixed(2) },
          { label: 'Vol×',  value: `${r.volRatio.toFixed(2)}×` },
          { label: 'RSI',   value: r.rsi.toFixed(1) },
        ].map(m => (
          <div key={m.label}>
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
              {m.label}
            </div>
            <div className="font-display" style={{ fontSize: 18, marginTop: 4, fontWeight: 500 }}>
              {m.value}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Signal strength
          </div>
          <div className="font-mono" style={{ fontSize: 11, color: 'var(--teal)' }}>{r.momentum}</div>
        </div>
        <div style={{ marginTop: 8 }}>
          <MomentumBar value={r.momentum} />
        </div>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--text-soft)', marginTop: 14, lineHeight: 1.5 }}>
        {r.reason}
      </div>
    </div>
  );
}

function TopResultsCards({ results }) {
  const top3 = results.slice(0, 3);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
        <div className="font-display" style={{ fontSize: 22 }}>Top momentum candidates</div>
        <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)', letterSpacing: '0.1em' }}>
          Sorted: volume desc · RSI tiebreaker
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: 16 }}>
        {top3.map((r, i) => <TopResultCard key={r.ticker} r={r} isHero={i === 0} />)}
      </div>
    </div>
  );
}

function ResultsTable({ results }) {
  return (
    <div className="glass" style={{ padding: 0, overflow: 'hidden' }}>
      <div style={{ padding: '18px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
        <div>
          <div className="eyebrow">Passed all filters</div>
          <div className="font-display" style={{ fontSize: 18, marginTop: 4 }}>Screener results</div>
        </div>
        <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)', letterSpacing: '0.1em' }}>
          {`${6} rows · ranked`}
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th style={{ width: 56 }}>Rank</th>
              <th>Ticker</th>
              <th>Price</th>
              <th>P/E</th>
              <th>Vol×</th>
              <th>RSI</th>
              <th style={{ width: 180 }}>Momentum</th>
              <th>Reason</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={r.ticker} className="reveal" style={{ animationDelay: `${i * 50}ms` }}>
                <td>
                  <span className="font-mono" style={{ color: r.rank <= 3 ? 'var(--teal)' : 'var(--text-mute)' }}>
                    {String(r.rank).padStart(2, '0')}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span className="font-display" style={{ fontSize: 15, color: 'var(--text)' }}>{r.ticker}</span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-mute)' }}>{r.name}</span>
                  </div>
                </td>
                <td className="font-mono">${r.price.toFixed(2)}</td>
                <td className="font-mono">{r.pe.toFixed(2)}</td>
                <td className="font-mono" style={{ color: 'var(--teal)' }}>{r.volRatio.toFixed(2)}×</td>
                <td className="font-mono">{r.rsi.toFixed(1)}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ flex: 1 }}>
                      <MomentumBar value={r.momentum} />
                    </div>
                    <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)', width: 22, textAlign: 'right' }}>{r.momentum}</span>
                  </div>
                </td>
                <td style={{ fontSize: 12.5, color: 'var(--text-soft)', maxWidth: 360 }}>{r.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function EmptyState({ summary, onRetry }) {
  return (
    <div className="glass reveal" style={{ padding: '54px 28px', textAlign: 'center' }}>
      <div style={{
        width: 96, height: 96, margin: '0 auto 18px', position: 'relative',
      }}>
        <div style={{
          position: 'absolute', inset: 0, borderRadius: 999,
          border: '1px solid rgba(94, 234, 212, 0.3)',
        }} />
        <div style={{
          position: 'absolute', inset: 12, borderRadius: 999,
          border: '1px dashed rgba(94, 234, 212, 0.25)',
        }} />
        <div style={{
          position: 'absolute', inset: '50%', width: 6, height: 6, transform: 'translate(-50%, -50%)',
          borderRadius: 999, background: 'var(--teal)', boxShadow: '0 0 16px var(--teal)',
        }} />
      </div>
      <div className="font-display" style={{ fontSize: 30, fontWeight: 500, letterSpacing: '-0.02em' }}>
        Nothing passed all three filters this time
      </div>
      <div style={{ color: 'var(--text-soft)', maxWidth: 520, margin: '12px auto 0', lineHeight: 1.55, fontSize: 14 }}>
        The screen is intentionally selective. Try again later, switch markets, or broaden your US ticker list.
      </div>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 22 }}>
        <button className="btn btn-primary" onClick={onRetry}>Run scan again</button>
        <button className="btn">Adjust universe</button>
      </div>

      <div style={{ marginTop: 36, maxWidth: 720, margin: '36px auto 0' }}>
        <Funnel summary={summary} />
      </div>
    </div>
  );
}

function ErrorPanel({ err, onRetry, market }) {
  const [open, setOpen] = useS(false);
  return (
    <div className="glass reveal" style={{ padding: 26, borderColor: 'rgba(251, 113, 133, 0.3)' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 18 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 12, flexShrink: 0,
          background: 'rgba(251, 113, 133, 0.1)',
          border: '1px solid rgba(251, 113, 133, 0.3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'var(--rose)', fontFamily: "'Space Grotesk', sans-serif", fontSize: 22,
        }}>!</div>
        <div style={{ flex: 1 }}>
          <div className="eyebrow" style={{ color: 'var(--rose)' }}>● Scan interrupted</div>
          <div className="font-display" style={{ fontSize: 24, marginTop: 6, fontWeight: 500 }}>
            {err.title}
          </div>
          <div style={{ color: 'var(--text-soft)', marginTop: 8, lineHeight: 1.55, fontSize: 13.5, maxWidth: 640 }}>
            {err.message}
          </div>
          <div className="font-mono" style={{ marginTop: 12, fontSize: 11, color: 'var(--text-mute)', letterSpacing: '0.08em' }}>
            Market preserved: <span style={{ color: 'var(--text-soft)' }}>{market}</span>
          </div>

          <div style={{ display: 'flex', gap: 10, marginTop: 18 }}>
            <button className="btn btn-primary" onClick={onRetry}>Retry scan</button>
            <button className="btn" onClick={() => setOpen(o => !o)}>
              {open ? "Hide technical details" : "View technical details"}
            </button>
          </div>

          {open && (
            <pre className="font-mono reveal" style={{
              marginTop: 14, padding: 14, borderRadius: 10,
              background: 'rgba(0,0,0,0.35)', border: '1px solid var(--border)',
              fontSize: 11.5, color: 'var(--text-soft)', whiteSpace: 'pre-wrap', lineHeight: 1.5,
            }}>
              [{err.code}]{"\n"}{err.detail}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}

window.MM_RESULTS = {
  ResultsSummary, Funnel, TopResultsCards, ResultsTable, EmptyState, ErrorPanel,
  Sparkline, MomentumBar, useCounter,
};
