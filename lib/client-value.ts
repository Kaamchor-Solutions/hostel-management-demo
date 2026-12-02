import { useSyncExternalStore } from "react"

const noSubscribe = () => () => {}

/** A value read only in the browser (today's date, for example). The server render and
 * hydration use `serverValue`, so the HTML matches before the browser value appears. */
export function useClientValue<T extends string | number>(read: () => T, serverValue: T): T {
  return useSyncExternalStore(noSubscribe, read, () => serverValue)
}
