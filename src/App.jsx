import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import KnowledgeBase from './components/KnowledgeBase'
import ChatPanel from './components/ChatPanel'
import Analytics from './components/Analytics'
import { retrieveAndAnswer, chunkText } from './utils/retrieval'

export default function App() {
  const [currentMode, setCurrentMode] = useState('customer')
  const [documents, setDocuments] = useState({})
  const [questionStats, setQuestionStats] = useState({})
  const [totalQuestions, setTotalQuestions] = useState(0)

  useEffect(() => {
    // placeholder: could load from localStorage
  }, [])

  function toggleMode() {
    setCurrentMode(m => (m === 'customer' ? 'admin' : 'customer'))
  }

  function addDocument(name, content) {
    const id = Date.now().toString()
    setDocuments(prev => ({
      ...prev,
      [id]: { name, content, chunks: chunkText(content), timestamp: new Date().toLocaleString() }
    }))
  }

  function deleteDocument(id) {
    setDocuments(prev => {
      const copy = { ...prev }
      delete copy[id]
      return copy
    })
  }

  function trackQuestion(question) {
    setTotalQuestions(t => t + 1)
    setQuestionStats(prev => ({ ...prev, [question]: (prev[question] || 0) + 1 }))
  }

  async function handleAsk(question) {
    // simple local retrieval
    const result = retrieveAndAnswer(question, documents)
    trackQuestion(question)
    return result
  }

  return (
    <div>
      <Navbar currentMode={currentMode} toggleMode={toggleMode} />
      <div className="container">
        <KnowledgeBase
          documents={documents}
          addDocument={addDocument}
          deleteDocument={deleteDocument}
        />

        <ChatPanel documents={documents} onAsk={handleAsk} />

        <div className="panel analytics-panel" style={{ display: currentMode === 'admin' ? 'flex' : 'none' }}>
          <Analytics totalQuestions={totalQuestions} totalDocs={Object.keys(documents).length} questionStats={questionStats} />
        </div>
      </div>
    </div>
  )
}
