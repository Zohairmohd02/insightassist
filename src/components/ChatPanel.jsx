import React, { useState, useRef } from 'react'

export default function ChatPanel({ documents, onAsk }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const btnRef = useRef()

  function addMessage(role, content, sources = []) {
    setMessages(m => [...m, { role, content, sources }])
  }

  async function sendMessage() {
    const question = input.trim()
    if (!question) return
    if (Object.keys(documents).length === 0) return alert('⚠️ Please upload at least one document before asking questions!')
    setInput('')
    btnRef.current.disabled = true
    addMessage('user', question)
    const result = await new Promise(resolve => setTimeout(async () => resolve(await onAsk(question)), 800))
    addMessage('assistant', result.answer, result.sources)
    btnRef.current.disabled = false
  }

  return (
    <div className="panel chat-panel">
      <div className="panel-header">
        <div className="panel-title">💬 Chat Assistant</div>
      </div>

      <div className="chat-messages" id="chatMessages">
        {messages.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">👋</div>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#374151', marginBottom: 8 }}>Welcome to InsightAssist AI</div>
            <div style={{ fontSize: 13 }}>Upload documents and ask questions to get instant, accurate answers with citations.</div>
          </div>
        ) : (
          messages.map((m, i) => (
            <div className={`message ${m.role}`} key={i}>
              <div className="message-avatar">{m.role === 'user' ? '👤' : '🤖'}</div>
              <div className="message-content">
                {m.content}
                {m.sources && m.sources.length > 0 && (
                  <div className="citations">
                    <div className="citation-title">📚 Sources:</div>
                    {m.sources.map((s, idx) => (
                      <div className="citation-item" key={idx}>📄 {s}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <div className="chat-input-area">
        <div className="chat-input-container">
          <input
            type="text"
            className="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            onKeyPress={(e) => { if (e.key === 'Enter') sendMessage() }}
          />
          <button className="btn btn-send" ref={btnRef} onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  )
}
