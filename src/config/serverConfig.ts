import env from 'dotenv'

env.config({ quiet: true })

export default {
  PORT: process.env.PORT || 4000,
  NODE_ENV: process.env.NODE_ENV || 'development',
}
