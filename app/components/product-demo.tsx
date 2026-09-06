'use client'

import { useState } from 'react'

// Deliberately fixed examples: this portfolio does not run Papaya's optimizer.
const scenarios = {
  target: {
    score: 75,
    hours: 168,
    pairs: 12,
    title: 'The target stays. The resources change.',
    detail: 'This example reaches the projected target with 36 additional tutoring hours.',
  },
  resources: {
    score: 72,
    hours: 132,
    pairs: 10,
    title: 'The resources stay. The outcome changes.',
    detail: 'This example stays within 132 hours, with a projected score three points below the target.',
  },
}

export default function ProductDemo({ showRoster = false }: { showRoster?: boolean }) {
  const [strategy, setStrategy] = useState<'target' | 'resources'>('target')
  const scenario = scenarios[strategy]
  const comparisons = [
    { label: 'Previous baseline', score: 61 },
    { label: 'No improvement', score: 59 },
    { label: 'Intervention', score: scenario.score },
  ]

  return (
    <div className="product-demo">
      <div className="demo-bar">
        <div className="demo-brand">
          <span className="papaya-mark" aria-hidden="true" />
          Papaya <span className="demo-product-name">/ Accountability</span>
        </div>
        <span>INTERACTIVE RECONSTRUCTION</span>
      </div>
      <div className="demo-main">
        <aside className="demo-sidebar" aria-label="Product context">
          <p>EXAMPLE SCHOOL</p>
          <span className="demo-nav-label">Overview</span>
          <span className="demo-nav-label">Assessment data</span>
          <span className="demo-nav-label current">Scenario comparison</span>
          <span className="demo-nav-label">Student roster</span>
        </aside>
        <div className="demo-content">
          <div className="demo-title">
            <p className="demo-heading">One goal. Two ways forward.</p>
            <span>PLANNING EXAMPLE</span>
          </div>
          <p className="demo-sub">
            Compare the trade-off when a school’s enrollment changes.
          </p>
          <div className="demo-choice" role="group" aria-label="Choose an illustrative planning strategy">
            <button
              type="button"
              aria-pressed={strategy === 'target'}
              onClick={() => setStrategy('target')}
            >
              Preserve the target
            </button>
            <button
              type="button"
              aria-pressed={strategy === 'resources'}
              onClick={() => setStrategy('resources')}
            >
              Preserve the resources
            </button>
          </div>
          <div className="demo-metrics">
            <div className="demo-metric">
              <span>Projected D2A score</span>
              <strong>{scenario.score}<span className="metric-unit"> / 100</span></strong>
              <small>Target: 75</small>
            </div>
            <div className="demo-metric">
              <span>Tutoring hours</span>
              <strong>{scenario.hours}<span className="metric-unit"> h</span></strong>
              <small>Resource reference: 132 h</small>
            </div>
            <div className="demo-metric">
              <span>Student–subject pairs</span>
              <strong>{scenario.pairs}</strong>
              <small>Proposed for tutoring</small>
            </div>
          </div>
          <div className="demo-chart">
            <div>
              <p className="chart-heading">Baseline and conditional projections</p>
              {comparisons.map((bar, index) => (
                <div className="bar-row" key={bar.label}>
                  <span>{bar.label}</span>
                  <div className="bar-track" aria-hidden="true">
                    <div
                      className={`bar-fill ${index === 2 ? 'selected' : ''}`}
                      style={{ width: `${bar.score}%` }}
                    />
                  </div>
                  <strong>{bar.score}</strong>
                </div>
              ))}
            </div>
            <div className="demo-result" aria-live="polite" aria-atomic="true">
              <strong>{scenario.title}</strong>
              <p>{scenario.detail}</p>
            </div>
          </div>
          <p className="demo-assumption">
            The previous baseline may describe an earlier roster. “No improvement”
            assumes unchanged performance levels; projections are not guaranteed outcomes.
          </p>
          {showRoster && (
            <table className="demo-table">
              <caption>Three illustrative rows from the proposed roster</caption>
              <thead>
                <tr>
                  <th scope="col">Student</th>
                  <th scope="col">Subject</th>
                  <th scope="col">Planned hours</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Example 001</td><td>Math</td><td>14 h</td></tr>
                <tr><td>Example 002</td><td>Reading</td><td>12 h</td></tr>
                <tr><td>Example 003</td><td>Math</td><td>16 h</td></tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
      <div className="demo-bottom">
        <span><i className="dot" aria-hidden="true" />Synthetic data · fixed illustrative scenarios</span>
        <span>Original scenario preserved</span>
      </div>
      <noscript>
        <p className="demo-nojs">
          The target example is shown. The resource example uses 132 hours for a
          projected score of 72 and 10 student–subject pairs.
        </p>
      </noscript>
    </div>
  )
}
