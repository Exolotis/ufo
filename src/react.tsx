import { useEffect } from 'react'
import { startUfo, type UfoOptions } from './ufo'

export function Ufo(props: UfoOptions) {
  useEffect(() => startUfo(props), [props.boredAfter, props.secret])
  return null
}
