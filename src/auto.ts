import { startUfo } from './ufo'

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => startUfo())
} else {
  startUfo()
}
