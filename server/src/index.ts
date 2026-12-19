import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import stockRouter from './routes/stock.js'
import authRouter from './routes/auth.js'
import { authenticate, requireLogin } from './middleware/auth.js'
import materialsRouter from './routes/materials.js'
import movementsRouter from './routes/movements.js'
import requestRouter from './routes/requests.js'
//set up a server  and add a middleware

const app = express()
app.use(cors())
app.use(express.json())
app.use(authenticate)

app.use('/api/stock', requireLogin, stockRouter)
app.use('/api/materials',requireLogin,materialsRouter)
app.use('/api/auth', authRouter)
app.use('/api/movements',requireLogin,movementsRouter)
app.use('/api/requests',requireLogin,requestRouter)

const port = Number(process.env.PORT) || 4000
app.listen(port, () => console.log('API running on port', port))