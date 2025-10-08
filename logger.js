// Logging system with adjustable log levels
const LogLevel = {
    DEBUG: 0,
    INFO: 1,
    WARN: 2,
    ERROR: 3,
    NONE: 4
};

const LogLevelNames = {
    0: 'DEBUG',
    1: 'INFO',
    2: 'WARN',
    3: 'ERROR',
    4: 'NONE'
};

class Logger {
    constructor() {
        this.level = LogLevel.INFO; // Default level
    }

    setLevel(level) {
        if (typeof level === 'string') {
            const upperLevel = level.toUpperCase();
            if (LogLevel.hasOwnProperty(upperLevel)) {
                this.level = LogLevel[upperLevel];
                console.log(`%c[LOGGER] Log level set to ${upperLevel}`, 'color: #9334e6; font-weight: bold');
            } else {
                console.error(`Invalid log level: ${level}. Valid levels: DEBUG, INFO, WARN, ERROR, NONE`);
            }
        } else if (typeof level === 'number') {
            this.level = level;
            console.log(`%c[LOGGER] Log level set to ${LogLevelNames[level]}`, 'color: #9334e6; font-weight: bold');
        }
    }

    getLevel() {
        return LogLevelNames[this.level];
    }

    debug(...args) {
        if (this.level <= LogLevel.DEBUG) {
            console.log('%c[DEBUG]', 'color: #5f6368', ...args);
        }
    }

    info(...args) {
        if (this.level <= LogLevel.INFO) {
            console.log('%c[INFO]', 'color: #1a73e8; font-weight: bold', ...args);
        }
    }

    warn(...args) {
        if (this.level <= LogLevel.WARN) {
            console.warn('%c[WARN]', 'color: #f9ab00; font-weight: bold', ...args);
        }
    }

    error(...args) {
        if (this.level <= LogLevel.ERROR) {
            console.error('%c[ERROR]', 'color: #d93025; font-weight: bold', ...args);
        }
    }
}

// Create global logger instance
const logger = new Logger();

// Expose to window for console access
window.setLogLevel = (level) => logger.setLevel(level);
window.getLogLevel = () => logger.getLevel();
window.logger = logger;

// Show available commands on load
console.log('%c[LOGGER] Logging system initialized. Commands:', 'color: #9334e6; font-weight: bold');
console.log('  setLogLevel("DEBUG")  - Show all logs including detailed debug info');
console.log('  setLogLevel("INFO")   - Show info, warnings, and errors (default)');
console.log('  setLogLevel("WARN")   - Show only warnings and errors');
console.log('  setLogLevel("ERROR")  - Show only errors');
console.log('  setLogLevel("NONE")   - Disable all logging');
console.log('  getLogLevel()         - Get current log level');
