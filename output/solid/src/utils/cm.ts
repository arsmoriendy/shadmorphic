import { twMerge } from "tailwind-merge"
import { cx, type CxOptions } from "class-variance-authority"

/** Concatenate and merge conditional tailwind classes */
export function cm(...inputs: CxOptions) {
  return twMerge(cx(inputs))
}
