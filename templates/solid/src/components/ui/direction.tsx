import { LocaleProvider, useLocaleContext } from "@ark-ui/solid/locale"
import { Accessor, createContext, ParentProps, useContext } from "solid-js"

/** Matches Ark's `Locale["dir"]` direction values. */
export type Direction = "ltr" | "rtl"

export type DirectionProviderProps = ParentProps<{
  /** The reading direction. Defaults to `"ltr"`. Alias for `dir`. */
  direction?: Direction
  /** Alias for `direction`. */
  dir?: Direction
  /**
   * The locale used for formatting and for Ark's locale context. Defaults to
   * `"en-US"` for LTR and `"ar"` for RTL.
   */
  locale?: string
}>

type DirectionContextValue = Accessor<Direction>

const DirectionContext = createContext<DirectionContextValue>()

const defaultLocale = (direction: Direction) =>
  direction === "rtl" ? "ar" : "en-US"

/**
 * Wraps Ark's `LocaleProvider` and exposes an explicit direction override.
 * Ark derives its own direction from the locale; `useDirection` uses the
 * explicit `direction`/`dir` prop (defaulting to `"ltr"`) and falls back to
 * the locale direction when used outside a provider.
 */
export function DirectionProvider(props: DirectionProviderProps) {
  const direction = () => props.direction ?? props.dir ?? "ltr"
  const locale = () => props.locale ?? defaultLocale(direction())

  return (
    <DirectionContext.Provider value={direction}>
      <LocaleProvider locale={locale()}>{props.children}</LocaleProvider>
    </DirectionContext.Provider>
  )
}

export function useDirection(): Accessor<Direction> {
  const direction = useContext(DirectionContext)
  const locale = useLocaleContext()

  return () => direction?.() ?? locale().dir
}
