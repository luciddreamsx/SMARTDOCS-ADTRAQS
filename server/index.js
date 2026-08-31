import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'smart-docs-api' })
})

// Placeholder routes — no auth or business logic yet
app.post('/api/login', (_req, res) => {
  res.status(501).json({ message: 'Login is not implemented yet' })
})

app.post('/api/signup', (_req, res) => {
  res.status(501).json({ message: 'Sign up is not implemented yet' })
})

app.listen(PORT, () => {
  console.log(`SMART DOCS API listening on http://localhost:${PORT}`)
})
