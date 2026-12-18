# ufo

A little UFO that follows your mouse.

TypeScript, zero dependencies, 9 KB.

## Script tag

```html
<script src="https://cdn.jsdelivr.net/gh/Exolotis/ufo/dist/ufo.min.js"></script>
```

## React

```bash
npm i github:Exolotis/ufo
```

```tsx
import { Ufo } from 'ufo-cursor/react'

export default function App() {
  return <Ufo />
}
```

## Anything else

```ts
import { startUfo } from 'ufo-cursor'

const stop = startUfo({ boredAfter: 5000, secret: 'ufo' })
```

## Tricks

- move fast and it leaves sparks
- stop, wait for the beam, click a word
- leave the mouse alone for 5 seconds
- type `ufo`

Live on [prasanna.lol](https://prasanna.lol)

MIT
