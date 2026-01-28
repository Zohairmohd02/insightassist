export function chunkText(text) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]
  const chunks = []
  let current = ''

  for (const sentence of sentences) {
    if ((current + sentence).length > 300 && current) {
      chunks.push(current.trim())
      current = sentence
    } else {
      current += ' ' + sentence
    }
  }

  if (current) chunks.push(current.trim())
  return chunks
}

export function retrieveAndAnswer(query, documents) {
  const queryLower = query.toLowerCase()
  const results = []

  const stopWords = ['the', 'is', 'at', 'which', 'on', 'a', 'an', 'and', 'or', 'but', 'in', 'with', 'to', 'for', 'of', 'as', 'by', 'from', 'how', 'what', 'when', 'where', 'who', 'why', 'can', 'do', 'does', 'my', 'your', 'i']
  const keywords = queryLower.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w))

  Object.entries(documents).forEach(([id, doc]) => {
    doc.chunks.forEach((chunk, chunkIndex) => {
      let score = 0
      const chunkLower = chunk.toLowerCase()

      keywords.forEach(keyword => {
        if (chunkLower.includes(keyword)) score += 20
        const regex = new RegExp(`\\b${keyword}`, 'gi')
        const matches = chunkLower.match(regex)
        if (matches) score += matches.length * 15
        const stemmed = keyword.slice(0, -1)
        if (stemmed.length > 3 && chunkLower.includes(stemmed)) score += 5
      })

      const matchedKeywords = keywords.filter(k => chunkLower.includes(k)).length
      score += matchedKeywords * 10
      if (chunk.length < 50) score *= 0.5

      if (score > 0) {
        results.push({ text: chunk, source: doc.name, chunkIndex, score })
      }
    })
  })

  results.sort((a, b) => b.score - a.score)
  const topResults = results.slice(0, 3)

  if (topResults.length === 0) {
    return {
      answer: "I searched through the uploaded documents but couldn't find information directly related to your question. Try asking about topics covered in your documents, or upload additional relevant documentation. You can also try rephrasing your question with different keywords.",
      sources: []
    }
  }

  let answer = ''
  if (topResults.length === 1) {
    answer = `${topResults[0].text}\n\nThis information comes from the uploaded documentation and should help answer your question.`
  } else {
    const mainChunk = topResults[0].text
    answer = `${mainChunk}\n\n`
    if (topResults.length > 1 && topResults[1].score > topResults[0].score * 0.5) {
      answer += `Additionally: ${topResults[1].text.substring(0, 150)}...`
    }
  }

  const sources = topResults.map(r => `${r.source} (Section ${r.chunkIndex + 1})`)
  return { answer, sources }
}
