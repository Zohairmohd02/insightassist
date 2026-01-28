import React from 'react'

export default function Analytics({ totalQuestions, totalDocs, questionStats }) {
  const topQuestions = Object.entries(questionStats).sort((a, b) => b[1] - a[1]).slice(0, 5)

  return (
    <>
      <div className="panel-header">
        <div className="panel-title">📊 Analytics</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{totalQuestions}</div>
        <div className="stat-label">TOTAL QUESTIONS</div>
      </div>

      <div className="stat-card">
        <div className="stat-value">{totalDocs}</div>
        <div className="stat-label">DOCUMENTS</div>
      </div>

      <div className="top-questions">
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: '#374151' }}>Top Questions</div>
        <div id="topQuestionsList">
          {topQuestions.length === 0 ? (
            <div className="empty-state"><div style={{ fontSize: 11 }}>No questions yet</div></div>
          ) : (
            topQuestions.map(([q, count], i) => (
              <div className="question-item" key={i}>
                <div className="question-text">{q}</div>
                <div className="question-count">{count}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  )
}
