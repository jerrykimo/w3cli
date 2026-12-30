import * as os from 'node:os';
import * as path from 'node:path';

/**
 * Root W3CLI user config/runtime directory.
 * Honors non-empty `W3CLI_CONFIG_DIR` or `OPENCLI_CONFIG_DIR`, otherwise falls back to `<homeDir>/.w3cli`.
 */
export function getOpenCliConfigDir(homeDir: string = os.homedir()): string {
  const override = process.env.W3CLI_CONFIG_DIR?.trim() || process.env.OPENCLI_CONFIG_DIR?.trim();
  if (override) return path.resolve(override);
  return path.join(homeDir, '.w3cli');
}

/** Root W3CLI user config file path: `<configDir>/config.json`. */
export function getOpenCliConfigPath(homeDir?: string): string {
  return path.join(getOpenCliConfigDir(homeDir), 'config.json');
}

/** User adapter overrides directory: `<configDir>/clis`. */
export function getUserClisDir(homeDir?: string): string {
  return path.join(getOpenCliConfigDir(homeDir), 'clis');
}

/** Cache directory: honors `W3CLI_CACHE_DIR` or `OPENCLI_CACHE_DIR`, otherwise `<configDir>/cache`. */
export function getOpenCliCacheDir(homeDir?: string): string {
  const override = process.env.W3CLI_CACHE_DIR?.trim() || process.env.OPENCLI_CACHE_DIR?.trim();
  if (override) return path.resolve(override);
  return path.join(getOpenCliConfigDir(homeDir), 'cache');
}
