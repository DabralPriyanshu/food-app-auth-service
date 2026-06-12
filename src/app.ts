import express, {
  type Request,
  type Response,
  type NextFunction,
} from 'express'
import type { HttpError } from 'http-errors'
import logger from './config/logger.js'
import authRouter from './routes/auth.js'

const app = express()
app.use(express.json())
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Auth Service' })
})
app.use('/auth', authRouter)

//global error handler

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: HttpError, req: Request, res: Response, next: NextFunction) => {
  logger.error(err.message)
  const statusCode = err.statusCode || 500
  res.status(statusCode).json({
    errors: [
      {
        type: err.name,
        message: err.message,
        path: '',
        location: '',
      },
    ],
  })
})
export default app
