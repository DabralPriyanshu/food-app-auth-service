import express from 'express'
import { AuthController } from '../controllers/AuthController.js'

const router: express.Router = express.Router()

const authController = new AuthController()

router.get('/register', authController.register)

export default router
