const { createLogger, format, transports } = require('winston');
const { combine, timestamp, json } = format;

// Winston logger configuration for JSON logging
const logger = createLogger({
    level: 'info', // Log level: error, warn, info, http, verbose, debug, silly
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), // Add timestamps
        json() // Format logs as JSON
    ),
    transports: [
        new transports.Console(), // Logs to the console
        new transports.File({ filename: 'logs/server.log', level: 'info' }), // Logs all info-level logs to file
        new transports.File({ filename: 'logs/errors.log', level: 'error' }) // Logs errors to a separate file
    ],
});

module.exports = logger;
