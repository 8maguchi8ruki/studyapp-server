import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/hello', (req, res) => {
  res.json({ message: 'Hello from backend!' })
})

// 簡易的なDB代わりにメモリに記録（本番ではDBに保存してください）
const learningRecords: { duration: number; timestamp: Date }[] = []

app.post('/api/learning/record', (req, res) => {
  const { duration } = req.body
  if (typeof duration !== 'number') {
    return res.status(400).json({ error: 'Invalid duration' })
  }
  learningRecords.push({ duration, timestamp: new Date() })
  console.log('学習時間記録:', duration)
  res.json({ message: 'Recorded successfully' })
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
