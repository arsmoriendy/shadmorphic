import type { cva, VariantProps } from "class-variance-authority"

export type CvaConfig<T> = NonNullable<Parameters<typeof cva<T>>[1]>

export type CvaVariantProps<T> = VariantProps<ReturnType<typeof cva<T>>>

export const defineCvaConfig = <T>(config: CvaConfig<T>) => config
