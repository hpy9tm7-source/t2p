import express from 'express'
import cors from 'cors'

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// Mock image generation endpoint
app.post('/api/generate-image', (req, res) => {
  const { prompt, params } = req.body
  
  // Simulate processing time
  setTimeout(() => {
    // Mock successful response with a placeholder image
    const mockResponse = {
      id: `img-${Date.now()}`,
      url: `https://picsum.photos/seed/${Date.now()}/1024/1024.jpg`,
      status: 'completed'
    }
    
    res.json(mockResponse)
  }, 1000 + Math.random() * 2000) // 1-3 second delay
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`)
})