import { useState } from "react"

export type PackageManager = "pnpm" | "yarn" | "npm" | "bun"

export function usePackageManager() {
  const [packageManager, setPackageManager] = useState<PackageManager>("pnpm")

  return [packageManager, setPackageManager] as const
}
