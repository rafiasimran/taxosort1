import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { frameworks, classify, parseTitles, exportCSV, reference } from './core.ts';
import type { Framework, Row, Fields } from './core.ts';
import { AboutPanel } from './components/AboutPanel.tsx';
import { EvaluationLab } from './components/EvaluationLab.tsx';
import { download } from './download.ts';
import './style.css';
const samples = reference.map((x) => x.title).join('\n');
function App() {
  const [tab, setTab] = useState<'workspace' | 'benchmark' | 'about'>('workspace');
  const [input, setInput] = useState(samples);
  const [fw, setFw] = useState<Framework>('standard');
  const [mode, setMode] = useState<'local' | 'ai'>('local');
  const [token, setToken] = useState('');
  const [consent, setConsent] = useState(false);
  const [rows, setRows] = useState<Row[]>(() =>
    reference.map((r, i) => classify(r.title, 'standard', i)),
  );
  const [status, setStatus] = useState('Synthetic reference examples loaded · local suggestions');
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [editing, setEditing] = useState<number | null>(null);
  const [draft, setDraft] = useState<Fields>(['', '', '', '']);
  const visible = rows.filter(
    (r) =>
      (filter === 'all' || r.review === filter) &&
      [r.title, ...r.fields].join(' ').toLowerCase().includes(query.toLowerCase()),
  );
  const approved = rows.filter((r) => r.review === 'approved').length;
  const labels = frameworks[rows[0]?.framework ?? fw].fields;
  async function run() {
    setBusy(true);
    setEditing(null);
    const start = performance.now();
    try {
      const titles = parseTitles(input, mode === 'ai' ? 8 : 100);
      let result: Row[];
      if (mode === 'local') {
        result = titles.map((t, i) => classify(t, fw, i));
      } else {
        if (!consent || !token)
          throw Error('Private access token and disclosure consent required.');
        const response = await fetch('/api/classify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
          body: JSON.stringify({ input, framework: fw, consent }),
        });
        const data = await response.json();
        if (!response.ok) throw Error(data.error || 'Private AI unavailable');
        result = data.rows;
      }
      setRows(result);
      setQuery('');
      setFilter('all');
      setStatus(
        result.length +
          ' suggestions · ' +
          (mode === 'local' ? 'local rules, not an LLM' : 'private AI') +
          ' · ' +
          ((performance.now() - start) / 1000).toFixed(2) +
          ' s · review before export',
      );
    } catch (e) {
      setStatus(e instanceof Error ? e.message : 'Classification failed');
    } finally {
      setBusy(false);
      setToken('');
    }
  }
  function edit(r: Row) {
    setEditing(r.id);
    setDraft([...r.fields] as Fields);
  }
  function approve() {
    if (draft.some((s) => !s.trim() || s.length > 300)) return;
    setRows((old) =>
      old.map((r) =>
        r.id === editing
          ? { ...r, fields: draft.map((s) => s.trim()) as Fields, review: 'approved' }
          : r,
      ),
    );
    setEditing(null);
    setStatus('Classification reviewed and approved locally.');
  }
  const metrics = [
    ['Titles', rows.length],
    ['Approved', approved],
    ['Pending', rows.length - approved],
    ['First-level labels', new Set(rows.map((r) => r.fields[0])).size],
  ];
  return (
    <div className="shell">
      <aside>
        <div className="brand">
          <span>◈</span> TaxoSort <small>v3</small>
        </div>
        <div className="kicker">LEARNING INTELLIGENCE</div>
        <nav>
          {(['workspace', 'benchmark', 'about'] as const).map((t) => (
            <button key={t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
              {t === 'workspace'
                ? '▦ Classification'
                : t === 'benchmark'
                  ? '◉ Evaluation lab'
                  : '◇ Architecture'}
            </button>
          ))}
        </nav>
        <div className="aside-note">
          Human-reviewed taxonomy
          <br />
          Local-first portfolio prototype
        </div>
      </aside>
      <main>
        <header>
          <span className="pill">Research & development prototype</span>
          <a href="https://github.com/rafiasimran/taxosort1" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </header>
        {tab === 'workspace' ? (
          <>
            <section className="hero">
              <div className="kicker">LEARNING CONTENT OPERATIONS</div>
              <h1>Turn course catalogs into structured knowledge.</h1>
              <p>
                Classify, review and export your learning content. Free local mode; private
                server-side AI when configured.
              </p>
            </section>
            <div className="metrics">
              {metrics.map(([n, v]) => (
                <div className="metric" key={n}>
                  <small>{n}</small>
                  <strong>{v}</strong>
                </div>
              ))}
            </div>
            <section className="panel">
              <h2>01 · Configure & classify</h2>
              <div className="controls">
                <label>
                  Taxonomy framework
                  <select
                    value={fw}
                    disabled={busy}
                    onChange={(e) => setFw(e.target.value as Framework)}
                  >
                    {Object.entries(frameworks).map(([k, f]) => (
                      <option key={k} value={k}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Engine
                  <select
                    value={mode}
                    disabled={busy}
                    onChange={(e) => {
                      setMode(e.target.value as typeof mode);
                      setToken('');
                      setConsent(false);
                    }}
                  >
                    <option value="local">Local rules — free</option>
                    <option value="ai">Private server-side AI</option>
                  </select>
                </label>
              </div>
              {mode === 'ai' && (
                <div className="notice">
                  <p>
                    Private AI requires administrator configuration. Use approved non-sensitive
                    titles only. Provider costs and retention policies may apply.
                  </p>
                  <label>
                    Private application access token (not provider key)
                    <input
                      type="password"
                      autoComplete="off"
                      value={token}
                      onChange={(e) => setToken(e.target.value)}
                    />
                  </label>
                  <label className="check">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                    />{' '}
                    I authorize sending these titles to the configured provider.
                  </label>
                </div>
              )}
              <label>
                Course titles (one per line)
                <textarea
                  value={input}
                  disabled={busy}
                  onChange={(e) => setInput(e.target.value)}
                  rows={7}
                />
              </label>
              <div className="actions">
                <button className="primary" disabled={busy} onClick={run}>
                  {busy ? 'Classifying…' : 'Classify titles →'}
                </button>
                <button disabled={busy} onClick={() => setInput(samples)}>
                  Load synthetic sample
                </button>
                <button disabled={busy} onClick={() => setInput('')}>
                  Clear
                </button>
              </div>
              <p role="status" className="muted">
                {status}
              </p>
            </section>
            <section className="panel">
              <h2>02 · Review & export</h2>
              <p className="muted">
                Current results: {frameworks[rows[0]?.framework ?? fw].name}. Confidence is not
                measured accuracy. Approval is a local review action.
              </p>
              <div className="actions">
                <input
                  aria-label="Search classifications"
                  placeholder="Search course or taxonomy"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <select
                  aria-label="Review filter"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">All review states</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                </select>
                <button
                  disabled={!visible.length || busy}
                  onClick={() => download(exportCSV(visible), 'text/csv', 'taxosort.csv')}
                >
                  CSV
                </button>
                <button
                  disabled={!visible.length || busy}
                  onClick={() =>
                    download(JSON.stringify(visible, null, 2), 'application/json', 'taxosort.json')
                  }
                >
                  JSON
                </button>
              </div>
              <small>
                {visible.length} of {rows.length} rows · exports match current filter
              </small>
              <div className="table">
                <table>
                  <thead>
                    <tr>
                      <th>Course title</th>
                      <th>{labels.join(' / ')}</th>
                      <th>Confidence</th>
                      <th>Review</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visible.map((r) => (
                      <tr key={r.id}>
                        <td>
                          {r.title}
                          <small className="sub">{r.source}</small>
                        </td>
                        <td>
                          {r.fields.map((v, i) => (
                            <span className="chip" key={i}>
                              {v}
                            </span>
                          ))}
                        </td>
                        <td>{r.confidence}</td>
                        <td>
                          <button disabled={busy} onClick={() => edit(r)}>
                            {r.review === 'approved' ? '✓ Approved' : 'Review'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {editing !== null && (
                <div className="notice">
                  <h3>Review taxonomy</h3>
                  {labels.map((l, i) => (
                    <label key={l}>
                      {l}
                      <input
                        value={draft[i]}
                        maxLength={300}
                        onChange={(e) =>
                          setDraft(
                            (old) => old.map((v, j) => (j === i ? e.target.value : v)) as Fields,
                          )
                        }
                      />
                    </label>
                  ))}
                  <div className="actions">
                    <button className="primary" onClick={approve}>
                      Approve corrected fields
                    </button>
                    <button onClick={() => setEditing(null)}>Cancel</button>
                  </div>
                </div>
              )}
            </section>
          </>
        ) : tab === 'benchmark' ? (
          <EvaluationLab />
        ) : (
          <AboutPanel />
        )}
        <footer>
          TaxoSort v3 · Independent portfolio prototype · Generic exports require LMS mapping.
        </footer>
      </main>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
