import ENV from './config/serverConfig.js'
import app from './app.js'
import logger from './config/logger.js'

const startServer = async () => {
  try {
    app.listen(ENV.PORT, () => {
      logger.warn(`Server is starting on port ${ENV.PORT}...`)
      logger.info(`Server is running on port ${ENV.PORT} `)
    })
  } catch (error) {
    logger.error('Error starting the server:', error)
    process.exit(1)
  }
}

startServer()
