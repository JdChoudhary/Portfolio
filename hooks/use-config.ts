import { useState } from "react"

export type InstallationType = "cli" | "manual"

type Config = {
  installationType: InstallationType
}

export function useConfig() {
  const [config, setConfig] = useState<Config>({
    installationType: "cli",
  })

  return [config, setConfig] as const
}
