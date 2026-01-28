import React, { useState, useRef } from 'react'

export default function KnowledgeBase({ documents, addDocument, deleteDocument }) {
  const [tab, setTab] = useState('upload')
  const pasteRef = useRef()
  const nameRef = useRef()

  function switchTab(t) {
    setTab(t)
  }

  async function onFiles(e) {
    const files = Array.from(e.target.files || [])
    for (const file of files) {
      const content = await readFile(file)
      addDocument(file.name, content)
    }
    e.target.value = ''
  }

  function readFile(file) {
    return new Promise(resolve => {
      const reader = new FileReader()
      reader.onload = (ev) => resolve(ev.target.result)
      reader.readAsText(file)
    })
  }

  function saveFromPaste() {
    const content = pasteRef.current.value.trim()
    const name = nameRef.current.value.trim()
    if (!content) return alert('Please paste some content first!')
    if (!name) return alert('Please enter a document name!')
    addDocument(name, content)
    pasteRef.current.value = ''
    nameRef.current.value = ''
    switchTab('upload')
  }

  const docEntries = Object.entries(documents)

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-title">📚 Knowledge Base</div>
        <span style={{ fontSize: 12, color: '#6b7280' }}>{docEntries.length} docs</span>
      </div>

      <div className="upload-section">
        <div className="upload-tabs">
          <button className={`tab-btn ${tab === 'upload' ? 'active' : ''}`} onClick={() => switchTab('upload')}>Upload</button>
          <button className={`tab-btn ${tab === 'paste' ? 'active' : ''}`} onClick={() => switchTab('paste')}>Paste</button>
        </div>

        <div id="uploadTab" className={`upload-area ${tab !== 'upload' ? 'hidden' : ''}`} onClick={() => document.getElementById('fileInput').click()}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>📁</div>
          <div style={{ fontSize: 13, fontWeight: 500 }}>Click to upload</div>
          <div style={{ fontSize: 11, color: '#6b7280', marginTop: 4 }}>TXT, PDF, MD</div>
          <input type="file" id="fileInput" accept=".txt,.pdf,.md" multiple style={{ display: 'none' }} onChange={onFiles} />
        </div>

        <div id="pasteTab" className={`paste-area ${tab === 'paste' ? 'active' : ''}`}>
          <textarea className="paste-textarea" ref={pasteRef} placeholder="Paste your document content here..."></textarea>
          <input type="text" className="doc-name-input" ref={nameRef} placeholder="Document name (e.g., FAQ.txt)" />
          <button className="btn btn-upload" onClick={saveFromPaste}>Save Document</button>
        </div>
      </div>

      <div className="knowledge-base" id="knowledgeBase">
        {docEntries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📄</div>
            <div style={{ fontSize: 13 }}>No documents yet</div>
          </div>
        ) : (
          docEntries.map(([id, doc]) => (
            <div className="doc-item" key={id}>
              <div className="doc-info">
                <div className="doc-title">📄 {doc.name}</div>
                <div className="doc-meta">{doc.chunks.length} chunks • {doc.timestamp}</div>
              </div>
              <button className="btn btn-delete" onClick={() => deleteDocument(id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
