/** Chrome without a window, for the tools that need a real page. Set CHROME to its path when it is not in the usual place. */
import { existsSync } from 'node:fs'

export const chrome = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((path) => path && existsSync(path))
