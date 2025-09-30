import express from 'express'
import './config/dotenv.js'
import popupRouter from './routes/popups.js'
import cors from 'cors'

const app = express()

app.use(cors())

app.use('/popups', popupRouter)

app.get('/', (req, res) => {
  res.status(200).send('<h1 style="text-align: center; margin-top: 50px;">Popups in NYC API</h1>')
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`🚀 Server listening on http://localhost:${PORT}`)
})