import { useCallback, useSyncExternalStore } from "react"

const getServerSnapshot = () => {
  return false
}

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (callback: () => void) => {
      const matchQueryList = matchMedia(query)
      matchQueryList.addEventListener("change", callback)
      return () => {
        matchQueryList.removeEventListener("change", callback)
      }
    },
    [query],
  )

  const getSnapshot = useCallback(() => {
    return matchMedia(query).matches
  }, [query])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
