import { MODULE } from '../constants.mjs';

/**
 * Logs a message at the specified level if logging is enabled.
 * Levels: 1=error, 2=warn, 3=verbose.
 *
 * @param {number} level - Minimum log level (1=error, 2=warn, 3=verbose)
 * @param {...*} args - Values to log
 * @returns {void}
 */
export function log(level, ...args) {
  const setting = game.settings?.get(MODULE.ID, 'loggingLevel') ?? '2';
  if (Number(setting) < level) return;
  const prefix = `${MODULE.NAME} |`;
  if (level === 1) console.error(prefix, ...args);
  else if (level === 2) console.warn(prefix, ...args);
  else console.log(prefix, ...args);
}
