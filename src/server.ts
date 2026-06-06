import ENV from './config/serverConfig.js'
import app from './app.js'

const startServer = async () => {
  try {
    app.listen(ENV.PORT, () => {
      console.log(`Server is running on port ${ENV.PORT}`)
    })
  } catch (error) {
    console.error('Error starting server:', error)
    process.exit(1)
  }
}

startServer()
