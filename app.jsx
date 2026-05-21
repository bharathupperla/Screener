// Momentum Matrix — main app shell
const { useState: uS, useEffect: uE, useMemo: uM, useRef: uR } = React;
const { RadarScanner, ScannerLoadingState } = window.MM_VISUAL;
const { ResultsSummary, Funnel, TopResultsCards, ResultsTable, EmptyState, ErrorPanel } = window.MM_RESULTS;
const D = window.MM_DATA;

// ---------- Top bar ----------
function TopBar() {
  return (
    <header style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '20px 32px', position: 'relative', zIndex: 2,
      borderBottom: '1px solid var(--border)',
      background: 'linear-gradient(180deg, rgba(8,11,16,0.7), rgba(8,11,16,0.2))',
      backdropFilter: 'blur(8px)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Brand mark */}
        <div style={{ position: 'relative', width: 32, height: 32 }}>
          <svg viewBox="0 0 32 32" width="32" height="32">
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5EEAD4" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="28" height="28" rx="7" fill="none" stroke="url(#lg)" strokeWidth="1.2" />
            <circle cx="16" cy="16" r="3.2" fill="#5EEAD4" />
            <circle cx="16" cy="16" r="8" fill="none" stroke="rgba(94,234,212,0.4)" strokeWidth="0.7" />
            <line x1="16" y1="6" x2="16" y2="9" stroke="rgba(94,234,212,0.7)" strokeWidth="0.8" />
            <line x1="16" y1="23" x2="16" y2="26" stroke="rgba(94,234,212,0.7)" strokeWidth="0.8" />
            <line x1="6" y1="16" x2="9" y2="16" stroke="rgba(94,234,212,0.7)" strokeWidth="0.8" />
            <line x1="23" y1="16" x2="26" y2="16" stroke="rgba(94,234,212,0.7)" strokeWidth="0.8" />
          </svg>
        </div>
        <div>
          <div className="font-display" style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em' }}>
            Momentum Matrix
          </div>
          <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
            Stock Screener · v0.9 PREVIEW
          </div>
        </div>
      </div>

      <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {['Scanner', 'Settings'].map((it, i) => (
          <a key={it} href="#" style={{
            padding: '8px 12px', fontSize: 12.5, color: i === 0 ? 'var(--text)' : 'var(--text-mute)',
            textDecoration: 'none', borderRadius: 8,
            background: i === 0 ? 'rgba(255,255,255,0.04)' : 'transparent',
            transition: 'all 0.15s',
          }}>
            {it}
          </a>
        ))}
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="dot dot-pulse" />
          <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-soft)', letterSpacing: '0.08em' }}>
            Markets OPEN · NYSE
          </span>
        </div>
        <div className="divider-v" style={{ height: 22 }} />
        <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)' }}>14:42:08 IST</span>
        <div className="divider-v" style={{ height: 22 }} />
        <div style={{
          width: 30, height: 30, borderRadius: 999,
          background: 'linear-gradient(135deg, #5EEAD4, #A78BFA)',
          border: '1px solid rgba(255,255,255,0.1)',
        }} />
      </div>
    </header>
  );
}

// ---------- Hero ----------
function Hero({ onStart, onSample, scanState }) {
  return (
    <section style={{
      display: 'grid', gridTemplateColumns: '1.05fr 1fr', gap: 56,
      alignItems: 'center', padding: '56px 32px 36px', position: 'relative', zIndex: 1,
    }}>
      <div>
        <div className="eyebrow" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="dot" />
          <span>Momentum × Value · India & US Markets</span>
        </div>

        <h1 className="font-display" style={{
          fontSize: 78, lineHeight: 1, fontWeight: 500, margin: '20px 0 0',
          letterSpacing: '-0.035em',
        }}>
          Momentum
          <br />
          <span style={{
            background: 'linear-gradient(120deg, #5EEAD4 0%, #67E8F9 35%, #A78BFA 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>Matrix.</span>
        </h1>

        <p style={{
          color: 'var(--text-soft)', fontSize: 17, lineHeight: 1.55,
          maxWidth: 520, marginTop: 22,
        }}>
          Momentum + value screening for India and US markets.
          Scan for unusual volume, positive RSI momentum, and disciplined valuation —
          ranked and visualized in a single clean view.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 32 }}>
          <button className="btn btn-primary" onClick={onStart} disabled={scanState === 'loading'}>
            {scanState === 'loading' ? 'Scanning…' : 'Start Scan'}
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button className="btn" onClick={onSample}>View Sample Results</button>
          <div style={{ marginLeft: 8, fontSize: 12, color: 'var(--text-mute)' }}>
            <span className="font-mono">⌘ K</span> for command palette
          </div>
        </div>

        {/* Quick stats strip */}
        <div style={{
          display: 'flex', alignItems: 'stretch', gap: 0,
          marginTop: 44, padding: '14px 18px',
          borderRadius: 12, border: '1px solid var(--border)',
          background: 'rgba(255,255,255,0.025)',
        }}>
          {[
            { label: 'Universes', value: '2', sub: 'India · US' },
            { label: 'Filters', value: '3', sub: 'Vol · RSI · P/E' },
            { label: 'Median scan', value: '4.3s', sub: 'mock data' },
            { label: 'Refresh', value: 'Auto', sub: 'on demand' },
          ].map((s, i, arr) => (
            <React.Fragment key={s.label}>
              <div style={{ flex: 1 }}>
                <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  {s.label}
                </div>
                <div className="font-display" style={{ fontSize: 22, marginTop: 4, fontWeight: 500 }}>
                  {s.value}
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-mute)', marginTop: 1 }}>{s.sub}</div>
              </div>
              {i < arr.length - 1 && <div className="divider-v" style={{ margin: '0 14px' }} />}
            </React.Fragment>
          ))}
        </div>

        <div className="font-mono" style={{ marginTop: 22, fontSize: 11, color: 'var(--text-dim)', letterSpacing: '0.06em' }}>
          ⓘ Sample UI only. Market-data integration will be added later. Not investment advice.
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <RadarScanner active={scanState === 'loading'} size={500} />

        {/* Floating HUD cards around the radar */}
        <div className="glass-deep" style={{
          position: 'absolute', top: '6%', right: '-2%',
          padding: '10px 14px', borderRadius: 12, minWidth: 160,
        }}>
          <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Live signal
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
            <span className="font-display" style={{ fontSize: 18 }}>VRT</span>
            <span className="font-mono" style={{ fontSize: 12, color: 'var(--teal)' }}>vol 4.73×</span>
          </div>
          <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-mute)', marginTop: 2 }}>
            RSI 71.4 · P/E 18.4
          </div>
        </div>

        <div className="glass-deep" style={{
          position: 'absolute', bottom: '8%', left: '-3%',
          padding: '10px 14px', borderRadius: 12, minWidth: 170,
        }}>
          <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
            Pipeline
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
            <span className="font-display" style={{ fontSize: 18 }}>500</span>
            <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)' }}>→</span>
            <span className="font-display" style={{ fontSize: 18, color: 'var(--teal)' }}>6</span>
          </div>
          <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-mute)', marginTop: 2 }}>
            candidates after filters
          </div>
        </div>

        <div className="glass-deep" style={{
          position: 'absolute', bottom: '36%', right: '-6%',
          padding: '8px 12px', borderRadius: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className="dot dot-pulse" />
            <span className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-soft)', letterSpacing: '0.08em' }}>
              {scanState === 'loading' ? 'SCANNING' : 'AWAITING SCAN'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------- Market selector ----------
function MarketSelector({ market, setMarket }) {
  const cards = [
    {
      id: 'India',
      title: 'India',
      sub: 'Nifty 500 Universe',
      desc: 'No ticker input required. Best for broad Indian market scans.',
      glyph: '◐',
      tags: ['Nifty 500', 'NSE', 'Auto universe'],
    },
    {
      id: 'US',
      title: 'United States',
      sub: 'Custom Ticker Universe',
      desc: 'Enter comma-separated tickers. Best for a focused list of names.',
      glyph: '◑',
      tags: ['Custom list', 'NYSE · NASDAQ', 'Manual input'],
    },
  ];

  return (
    <div>
      <div className="eyebrow" style={{ marginBottom: 14 }}>01 · Choose a universe</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {cards.map(c => {
          const selected = market === c.id;
          return (
            <button key={c.id} onClick={() => setMarket(c.id)} className="lift"
              style={{
                textAlign: 'left',
                padding: '22px 22px 20px',
                borderRadius: 18,
                border: selected ? '1px solid rgba(94, 234, 212, 0.55)' : '1px solid var(--border)',
                background: selected
                  ? 'linear-gradient(180deg, rgba(94, 234, 212, 0.08), rgba(94, 234, 212, 0.02))'
                  : 'linear-gradient(180deg, rgba(255,255,255,0.045), rgba(255,255,255,0.02))',
                backdropFilter: 'blur(14px)',
                boxShadow: selected
                  ? '0 0 0 1px rgba(94, 234, 212, 0.18) inset, 0 30px 60px -30px rgba(45, 212, 191, 0.45), 0 0 40px -10px rgba(94, 234, 212, 0.35)'
                  : '0 1px 0 rgba(255,255,255,0.04) inset, 0 20px 50px -30px rgba(0,0,0,0.7)',
                color: 'inherit',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
                transition: 'all 0.22s ease',
              }}
            >
              {selected && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'radial-gradient(400px 200px at 100% 0%, rgba(94,234,212,0.1), transparent 60%)',
                  pointerEvents: 'none',
                }} />
              )}

              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', position: 'relative' }}>
                <div>
                  <div className="eyebrow" style={{ color: selected ? 'var(--teal)' : 'var(--text-mute)' }}>{c.sub}</div>
                  <div className="font-display" style={{ fontSize: 28, fontWeight: 500, marginTop: 6, letterSpacing: '-0.02em' }}>
                    {c.title}
                  </div>
                </div>
                <div style={{
                  width: 38, height: 38, borderRadius: 999,
                  border: selected ? '1px solid rgba(94, 234, 212, 0.5)' : '1px solid var(--border-strong)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: selected ? 'var(--teal)' : 'var(--text-mute)',
                  background: selected ? 'rgba(94, 234, 212, 0.08)' : 'transparent',
                  fontSize: 16,
                }}>{c.glyph}</div>
              </div>

              <div style={{ fontSize: 13.5, color: 'var(--text-soft)', lineHeight: 1.55, marginTop: 14, position: 'relative' }}>
                {c.desc}
              </div>

              <div style={{ display: 'flex', gap: 6, marginTop: 16, flexWrap: 'wrap', position: 'relative' }}>
                {c.tags.map(t => (
                  <span key={t} style={{
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5,
                    padding: '4px 8px', borderRadius: 6,
                    border: '1px solid var(--border)',
                    color: 'var(--text-mute)',
                    letterSpacing: '0.04em',
                  }}>{t}</span>
                ))}
              </div>

              <div style={{
                position: 'absolute', top: 16, right: 16,
                width: 18, height: 18, borderRadius: 999,
                border: selected ? '1px solid var(--teal)' : '1px solid var(--border-strong)',
                background: selected ? 'var(--teal)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {selected && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#05070A" strokeWidth="3.5">
                    <path d="M5 12l5 5 9-11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Ticker input ----------
function TickerInput({ value, setValue }) {
  const chips = ['VRT', 'GEV', 'IBM', 'JPM', 'NVDA', 'MSFT', 'AMD', 'PLTR'];
  const addChip = (t) => {
    const parts = value.split(',').map(s => s.trim()).filter(Boolean);
    if (parts.includes(t)) return;
    parts.push(t);
    setValue(parts.join(', '));
  };

  return (
    <div className="reveal" style={{ marginTop: 18 }}>
      <div className="eyebrow" style={{ marginBottom: 10 }}>02 · Tickers</div>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '4px 4px 4px 18px',
        borderRadius: 14,
        border: '1px solid var(--border)',
        background: 'rgba(255,255,255,0.03)',
      }}>
        <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)', letterSpacing: '0.12em' }}>$ </span>
        <input type="text" value={value} onChange={(e) => setValue(e.target.value)}
          placeholder="VRT, GEV, IBM, JPM"
          style={{
            flex: 1, padding: '14px 0', background: 'transparent', border: 'none',
            color: 'var(--text)', fontFamily: "'JetBrains Mono', monospace",
            fontSize: 14, letterSpacing: '0.05em', outline: 'none',
          }}
        />
        <button className="btn btn-ghost" onClick={() => setValue('')} style={{ padding: '8px 12px' }}>Clear</button>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11.5, color: 'var(--text-mute)', marginRight: 4 }}>Quick add</span>
        {chips.map(t => (
          <button key={t} className="chip" onClick={() => addChip(t)}>{t}</button>
        ))}
      </div>
      <div style={{ fontSize: 11.5, color: 'var(--text-dim)', marginTop: 10 }}>
        Enter comma-separated US tickers. Future integration will pass this list to the screener.
      </div>
    </div>
  );
}

// ---------- Scan control panel ----------
function ScanControlPanel({ market, tickers, onStart, onRefresh, scanState, summary }) {
  const universe =
    market === 'India'
      ? 'Nifty 500 sample universe (mock data)'
      : tickers.split(',').map(s => s.trim()).filter(Boolean).length + ' custom US tickers';

  return (
    <div className="glass" style={{ padding: 24 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
          <Field label="Market">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <span style={{
                fontFamily: "'JetBrains Mono', monospace", fontSize: 10.5,
                padding: '3px 7px', borderRadius: 5,
                background: 'rgba(94, 234, 212, 0.08)', border: '1px solid rgba(94, 234, 212, 0.3)',
                color: 'var(--teal)', letterSpacing: '0.08em',
              }}>{market.toUpperCase()}</span>
              <span style={{ fontSize: 13.5, color: 'var(--text)' }}>{market === 'India' ? 'NSE · Nifty 500' : 'US · NYSE & NASDAQ'}</span>
            </span>
          </Field>

          <Field label="Universe">
            <span style={{ fontSize: 13.5, color: 'var(--text-soft)' }}>{universe}</span>
          </Field>

          <Field label="Filters">
            <span style={{ display: 'flex', gap: 8 }}>
              {['P/E < 20', 'Vol > 2.0×', 'RSI > 50'].map(f => (
                <span key={f} className="chip" style={{ cursor: 'default' }}>{f}</span>
              ))}
            </span>
          </Field>

          <Field label="Cache">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span className="dot" />
              <span style={{ fontSize: 13.5, color: 'var(--text-soft)' }}>
                {summary.cacheStatus}
              </span>
              <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)' }}>
                · {summary.lastRefreshed}
              </span>
            </span>
          </Field>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button className="btn" onClick={onRefresh} disabled={scanState === 'loading'}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 12a9 9 0 0 1 15.5-6.3L21 8M21 4v4h-4M21 12a9 9 0 0 1-15.5 6.3L3 16M3 20v-4h4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Refresh
          </button>
          <button className="btn btn-primary" onClick={onStart} disabled={scanState === 'loading'}>
            {scanState === 'loading' ? 'Scanning…' : 'Run Scan'}
          </button>
        </div>
      </div>

      <div className="font-mono" style={{ marginTop: 16, fontSize: 11, color: 'var(--text-dim)', letterSpacing: '0.04em' }}>
        ⓘ Sample data only. Final integration will pull live constituents and prices from the screener service.
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-mute)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}

// ---------- Sector heatstrip ----------
function SectorHeatstrip({ heat }) {
  return (
    <div className="glass reveal" style={{ padding: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
        <div>
          <div className="eyebrow">Sector distribution</div>
          <div className="font-display" style={{ fontSize: 18, marginTop: 4 }}>Where candidates surfaced</div>
        </div>
        <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-mute)' }}>9 sectors · sample</div>
      </div>
      <div style={{ display: 'flex', gap: 4, height: 56, alignItems: 'flex-end' }}>
        {heat.map((s, i) => {
          const intensity = s.pass / Math.max(1, s.total);
          return (
            <div key={s.name} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{
                flex: 1, position: 'relative', borderRadius: 4,
                background: `linear-gradient(180deg, rgba(94,234,212,${0.08 + intensity * 0.6}), rgba(94,234,212,${0.02 + intensity * 0.1}))`,
                border: `1px solid rgba(94,234,212,${0.12 + intensity * 0.4})`,
                boxShadow: intensity > 0.15 ? `0 0 18px -4px rgba(94,234,212,${intensity})` : 'none',
              }}>
                <div className="font-mono" style={{
                  position: 'absolute', top: 5, left: 6,
                  fontSize: 10, color: intensity > 0.1 ? 'var(--teal)' : 'var(--text-mute)',
                  letterSpacing: '0.04em',
                }}>
                  {s.pass}/{s.total}
                </div>
              </div>
              <div className="font-mono" style={{
                fontSize: 9.5, color: 'var(--text-mute)',
                letterSpacing: '0.06em', textTransform: 'uppercase',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
              }}>
                {s.name}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- UI Preview Controls (state switcher) ----------
function UIPreviewControls({ state, setState }) {
  const [open, setOpen] = uS(true);
  const states = ['idle', 'loading', 'results', 'empty', 'error'];

  return (
    <div style={{
      position: 'fixed', bottom: 18, right: 18, zIndex: 50,
      transition: 'transform 0.3s ease',
    }}>
      {!open && (
        <button className="btn glass-deep" onClick={() => setOpen(true)}
          style={{ borderRadius: 999, padding: '10px 14px' }}>
          <span className="dot" /> UI Preview
        </button>
      )}
      {open && (
        <div className="glass-deep reveal" style={{ padding: 12, minWidth: 240 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
            <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-mute)', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
              UI Preview Controls
            </div>
            <button onClick={() => setOpen(false)} style={{
              background: 'transparent', border: 'none', color: 'var(--text-mute)',
              cursor: 'pointer', fontSize: 16, lineHeight: 1, padding: 2,
            }}>×</button>
          </div>
          <div style={{ display: 'grid', gap: 4 }}>
            {states.map(s => (
              <button key={s} onClick={() => setState(s)}
                style={{
                  textAlign: 'left',
                  padding: '8px 12px', borderRadius: 7,
                  border: state === s ? '1px solid rgba(94, 234, 212, 0.4)' : '1px solid transparent',
                  background: state === s ? 'rgba(94, 234, 212, 0.06)' : 'rgba(255,255,255,0.02)',
                  color: state === s ? 'var(--teal)' : 'var(--text-soft)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 11.5, letterSpacing: '0.06em',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: 8,
                  textTransform: 'capitalize',
                }}>
                <span style={{
                  width: 5, height: 5, borderRadius: 999,
                  background: state === s ? 'var(--teal)' : 'var(--text-dim)',
                  boxShadow: state === s ? '0 0 8px var(--teal)' : 'none',
                }} />
                {s}
              </button>
            ))}
          </div>
          <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-dim)', marginTop: 10, letterSpacing: '0.06em' }}>
            Mock states · no backend
          </div>
        </div>
      )}
    </div>
  );
}

// ---------- Main app ----------
function App() {
  const [market, setMarket] = uS('US');
  const [tickers, setTickers] = uS('VRT, GEV, IBM, JPM');
  const [scanState, setScanState] = uS('idle'); // idle | loading | results | empty | error

  const runScan = (targetState = 'results') => {
    setScanState('loading');
    window.scrollTo({ top: document.getElementById('scan-zone')?.offsetTop || 0, behavior: 'smooth' });
    const dur = 4400;
    setTimeout(() => setScanState(targetState), dur);
  };

  // When state forced via UI Preview Controls, just snap to it (skip loading delay)
  const setStateDirect = (s) => {
    setScanState(s);
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh' }}>
      <TopBar />

      <Hero
        scanState={scanState}
        onStart={() => runScan('results')}
        onSample={() => runScan('results')}
      />

      <main id="scan-zone" style={{ padding: '24px 32px 100px', display: 'flex', flexDirection: 'column', gap: 28 }}>
        {/* Selector + ticker input + scan panel */}
        <section style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
          <div className="glass" style={{ padding: 26 }}>
            <MarketSelector market={market} setMarket={setMarket} />
            {market === 'US' ? (
              <TickerInput value={tickers} setValue={setTickers} />
            ) : (
              <div className="reveal" style={{
                marginTop: 18, padding: '16px 18px',
                borderRadius: 12, border: '1px solid var(--border)',
                background: 'rgba(94, 234, 212, 0.04)',
                display: 'flex', alignItems: 'center', gap: 12,
              }}>
                <div style={{
                  width: 26, height: 26, borderRadius: 999,
                  border: '1px solid rgba(94, 234, 212, 0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--teal)', fontFamily: "'Space Grotesk', sans-serif",
                }}>ⓘ</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-soft)' }}>
                  India mode scans the <span style={{ color: 'var(--text)' }}>Nifty 500</span> universe automatically — no ticker input needed.
                </div>
              </div>
            )}
          </div>

          <div className="glass" style={{ padding: 26, display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="eyebrow">03 · Filter rules</div>
            <FilterRule
              n="01" title="Relative volume > 2.0×"
              desc="Identifies abnormal trading interest vs the constituent's session average."
              accent="#5EEAD4"
            />
            <FilterRule
              n="02" title="RSI(14) > 50"
              desc="Confirms positive momentum profile across the recent 14-session window."
              accent="#67E8F9"
            />
            <FilterRule
              n="03" title="P/E ratio < 20"
              desc="Applies a valuation discipline to filter overheated names from the funnel."
              accent="#A78BFA"
            />
            <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-dim)', letterSpacing: '0.06em', marginTop: 4 }}>
              Ranking: relative volume desc · RSI tiebreaker
            </div>
          </div>
        </section>

        <ScanControlPanel
          market={market}
          tickers={tickers}
          onStart={() => runScan('results')}
          onRefresh={() => runScan('results')}
          scanState={scanState}
          summary={D.SUMMARY}
        />

        {/* State-driven main content */}
        {scanState === 'idle' && <IdlePlaceholder onStart={() => runScan('results')} />}

        {scanState === 'loading' && (
          <div className="glass" style={{ padding: 28 }}>
            <ScannerLoadingState messages={D.LOADING_MESSAGES} market={market} />
          </div>
        )}

        {scanState === 'results' && (
          <>
            <ResultsSummary summary={D.SUMMARY} market={market} />
            <section style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 24 }}>
              <Funnel summary={D.SUMMARY} />
              <SectorHeatstrip heat={D.SECTOR_HEAT} />
            </section>
            <TopResultsCards results={D.MOCK_RESULTS} />
            <ResultsTable results={D.MOCK_RESULTS} />
          </>
        )}

        {scanState === 'empty' && (
          <EmptyState
            summary={{ ...D.SUMMARY, pePass: 0 }}
            onRetry={() => runScan('results')}
          />
        )}

        {scanState === 'error' && (
          <ErrorPanel err={D.MOCK_ERROR} onRetry={() => runScan('results')} market={market} />
        )}
      </main>

      <Footer />

      <UIPreviewControls state={scanState} setState={setStateDirect} />
    </div>
  );
}

function FilterRule({ n, title, desc, accent }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '48px 1fr', gap: 14, alignItems: 'flex-start' }}>
      <div style={{
        width: 40, height: 40, borderRadius: 10,
        border: `1px solid ${accent}40`,
        background: `${accent}10`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: accent, fontFamily: "'JetBrains Mono', monospace", fontSize: 11.5, letterSpacing: '0.08em',
      }}>{n}</div>
      <div>
        <div className="font-display" style={{ fontSize: 15.5, fontWeight: 500 }}>{title}</div>
        <div style={{ fontSize: 12.5, color: 'var(--text-soft)', marginTop: 3, lineHeight: 1.5 }}>{desc}</div>
      </div>
    </div>
  );
}

function IdlePlaceholder({ onStart }) {
  return (
    <div className="glass reveal" style={{ padding: '46px 28px', textAlign: 'center' }}>
      <div className="eyebrow" style={{ color: 'var(--teal)' }}>● Awaiting first scan</div>
      <div className="font-display" style={{ fontSize: 32, fontWeight: 500, marginTop: 12, letterSpacing: '-0.02em' }}>
        Press <span style={{ color: 'var(--teal)' }}>Run Scan</span> to filter the universe
      </div>
      <div style={{ color: 'var(--text-soft)', maxWidth: 560, margin: '12px auto 22px', fontSize: 14, lineHeight: 1.55 }}>
        Once a scan completes you'll see the universe funnel, a sector heatstrip, the top momentum candidates,
        and the full filtered table. No real trades are placed — this is a sample preview.
      </div>
      <button className="btn btn-primary" onClick={onStart}>Start Scan</button>
    </div>
  );
}

function Footer() {
  return (
    <footer style={{
      padding: '24px 32px', borderTop: '1px solid var(--border)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      fontSize: 11.5, color: 'var(--text-mute)',
    }}>
      <div className="font-mono" style={{ letterSpacing: '0.06em' }}>
        © Momentum Matrix · UI preview · Sample data only · Not investment advice
      </div>
      <div className="font-mono" style={{ letterSpacing: '0.08em' }}>
        BUILD 0.9.0-rc · MOCK-SCANNER · {new Date().toISOString().slice(0, 10)}
      </div>
    </footer>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
