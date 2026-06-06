import winston from 'winston'
import ENV from './serverConfig.js'
const customLevels = {
  levels: {
    error: 0,
    warn: 1,
    info: 2,
  },
  colors: {
    error: 'red',
    warn: 'yellow',
    info: 'green',
  },
}

// add colors to the custom levels
winston.addColors(customLevels.colors)

const logger = winston.createLogger({
  level: 'info',
  defaultMeta: { service: 'auth-service' },
  transports: [
    new winston.transports.File({
      filename: 'logs/combine.log',
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
      silent: ENV.NODE_ENV === 'test',
    }),
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
      silent: ENV.NODE_ENV === 'test',
    }),
    new winston.transports.Console({
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
        winston.format.colorize({ all: true }),
      ),
      silent: ENV.NODE_ENV === 'test',
    }),
  ],
})

export default logger
