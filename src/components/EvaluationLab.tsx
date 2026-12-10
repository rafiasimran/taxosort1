import { useState } from 'react';
import { benchmark } from '../core.ts';

export function EvaluationLab() {
  const [bench, setBench] = useState<ReturnType<typeof benchmark> | null>(null);
  return (
    <>
      <section className="hero">
        <div className="kicker">EVALUATION LAB</div>
        <h1>Measure agreement, not model confidence.</h1>
        <p>
          Compare the local classifier against 18 manually authored synthetic reference labels for
          Standard L&D. This development fixture is not an independent validation dataset.
        </p>
        <button className="primary" onClick={() => setBench(benchmark())}>
          Run reference benchmark
        </button>
      </section>
      {bench && (
        <>
          <div className="metrics">
            <div className="metric">
              <small>Exact domain agreement</small>
              <strong>{Math.round(bench.accuracy * 100)}%</strong>
            </div>
            <div className="metric">
              <small>Matches</small>
              <strong>
                {bench.correct}/{bench.total}
              </strong>
            </div>
            <div className="metric">
              <small>Non-abstained</small>
              <strong>{Math.round(bench.coverage * 100)}%</strong>
            </div>
          </div>
          <section className="panel">
            <h2>Reference results</h2>
            <div className="table">
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Expected</th>
                    <th>Predicted</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  {bench.cases.map((r) => (
                    <tr key={r.title}>
                      <td>{r.title}</td>
                      <td>{r.expected}</td>
                      <td>{r.actual}</td>
                      <td className={r.actual === r.expected ? 'good' : 'bad'}>
                        {r.actual === r.expected ? 'Match' : 'Mismatch'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted">
              Mismatches reveal limitations of first-match keyword rules. Reference labels need
              independent expert review; no live LLM benchmark has been performed.
            </p>
          </section>
        </>
      )}
    </>
  );
}
