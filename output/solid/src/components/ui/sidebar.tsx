import { cva, VariantProps } from "class-variance-authority"
import {
  Accessor,
  Component,
  ComponentProps,
  createContext,
  createSignal,
  JSX,
  mergeProps,
  onCleanup,
  onMount,
  Setter,
  Show,
  splitProps,
  useContext,
} from "solid-js"
import { Dynamic } from "solid-js/web"
import { Button } from "#/components/ui/button"
import { Input } from "#/components/ui/input"
import { Separator } from "#/components/ui/separator"
import { Sheet } from "#/components/ui/sheet"
import { Skeleton } from "#/components/ui/skeleton"
import { Tooltip } from "#/components/ui/tooltip"
import type { TooltipContentProps } from "#/components/ui/tooltip"
import { useIsMobile } from "#/lib/use-mobile"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const SIDEBAR_COOKIE_NAME = "sidebar_state"
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7
export const SIDEBAR_WIDTH = "16rem"
export const SIDEBAR_WIDTH_MOBILE = "18rem"
export const SIDEBAR_WIDTH_ICON = "3rem"
export const SIDEBAR_KEYBOARD_SHORTCUT = "b"

export type SidebarState = "expanded" | "collapsed"
export type SidebarSide = "left" | "right"
export type SidebarVariant = "sidebar" | "floating" | "inset"
export type SidebarCollapsible = "offcanvas" | "icon" | "none"

export type SidebarContextValue = {
  state: Accessor<SidebarState>
  open: Accessor<boolean>
  setOpen: (value: boolean | ((value: boolean) => boolean)) => void
  openMobile: Accessor<boolean>
  setOpenMobile: Setter<boolean>
  isMobile: Accessor<boolean>
  toggleSidebar: () => void
}

const SidebarContext = createContext<SidebarContextValue>()

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.")
  }

  return context
}

type PolymorphicElement = string | Component<any>
type PolymorphicRender = (
  props: Accessor<Record<string, unknown>>
) => JSX.Element

function renderPolymorphic(
  props: { as?: PolymorphicElement; asChild?: PolymorphicRender },
  defaultTag: PolymorphicElement,
  mergedProps: Record<string, unknown>
) {
  if (props.asChild) return props.asChild(() => mergedProps)
  return <Dynamic component={props.as ?? defaultTag} {...mergedProps} />
}

function PanelLeftIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </svg>
  )
}

export type SidebarProviderProps = ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

export function SidebarProvider(props: SidebarProviderProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "defaultOpen",
    "onOpenChange",
    "open",
    "style",
  ])
  const isMobile = useIsMobile()
  const [openMobile, setOpenMobile] = createSignal(false)
  const [internalOpen, setInternalOpen] = createSignal(
    lprops.defaultOpen ?? true
  )

  const open = () => lprops.open ?? internalOpen()
  const state = (): SidebarState => (open() ? "expanded" : "collapsed")

  const setOpen = (value: boolean | ((value: boolean) => boolean)) => {
    const openState = typeof value === "function" ? value(open()) : value
    if (lprops.onOpenChange) {
      lprops.onOpenChange(openState)
    } else {
      setInternalOpen(openState)
    }

    if (typeof document !== "undefined") {
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`
    }
  }

  const toggleSidebar = () => {
    if (isMobile()) {
      setOpenMobile((value) => !value)
    } else {
      setOpen((value) => !value)
    }
  }

  onMount(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === SIDEBAR_KEYBOARD_SHORTCUT &&
        (event.metaKey || event.ctrlKey)
      ) {
        event.preventDefault()
        toggleSidebar()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    onCleanup(() => window.removeEventListener("keydown", handleKeyDown))
  })

  const mergedStyle = () => {
    const style = lprops.style
    if (typeof style === "string") {
      return `--sidebar-width: ${SIDEBAR_WIDTH}; --sidebar-width-icon: ${SIDEBAR_WIDTH_ICON}; ${style}`
    }

    return {
      "--sidebar-width": SIDEBAR_WIDTH,
      "--sidebar-width-icon": SIDEBAR_WIDTH_ICON,
      ...style,
    }
  }

  const contextValue: SidebarContextValue = {
    state,
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    isMobile,
    toggleSidebar,
  }

  return (
    <SidebarContext.Provider value={contextValue}>
      <div
        data-slot="sidebar-wrapper"
        style={mergedStyle()}
        class={cm("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar", lprops.class)}
        {...rprops}
      >
        {lprops.children}
      </div>
    </SidebarContext.Provider>
  )
}

export type SidebarProps = ComponentProps<"div"> & {
  side?: SidebarSide
  variant?: SidebarVariant
  collapsible?: SidebarCollapsible
  portalled?: boolean
}

type SidebarGapProps = {
  variant: SidebarVariant
}

function SidebarGap(props: SidebarGapProps) {
  const floating = () =>
    props.variant === "floating" || props.variant === "inset"

  return (
    <div
      data-slot="sidebar-gap"
      class={cm(
        "relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear group-data-[collapsible=offcanvas]:w-0 group-data-[side=right]:rotate-180",
        floating()
          ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]"
          : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)"
      )}
    />
  )
}

type SidebarContainerProps = ComponentProps<"div"> & {
  side: SidebarSide
  variant: SidebarVariant
}

function SidebarContainer(props: SidebarContainerProps) {
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "side",
    "variant",
  ])
  const floating = () =>
    lprops.variant === "floating" || lprops.variant === "inset"

  return (
    <div
      data-slot="sidebar-container"
      data-side={lprops.side}
      class={cm(
        "fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex",
        floating()
          ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]"
          : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l",
        lprops.class
      )}
      {...rprops}
    >
      {lprops.children}
    </div>
  )
}

type SidebarInnerProps = ComponentProps<"div">

function SidebarInner(props: SidebarInnerProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <div
      data-sidebar="sidebar"
      data-slot="sidebar-inner"
      class={cm("flex size-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 group-data-[variant=floating]:ring-sidebar-border", lprops.class)}
      {...rprops}
    >
      {lprops.children}
    </div>
  )
}

type SidebarDesktopProps = ComponentProps<"div"> & {
  collapsible: SidebarCollapsible
  side: SidebarSide
  variant: SidebarVariant
}

function SidebarDesktop(props: SidebarDesktopProps) {
  const { state } = useSidebar()
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "collapsible",
    "side",
    "variant",
  ])

  return (
    <div
      class="group peer hidden text-sidebar-fg md:block"
      data-state={state()}
      data-collapsible={state() === "collapsed" ? lprops.collapsible : ""}
      data-variant={lprops.variant}
      data-side={lprops.side}
      data-slot="sidebar"
    >
      <SidebarGap variant={lprops.variant} />
      <SidebarContainer
        side={lprops.side}
        variant={lprops.variant}
        class={lprops.class}
        {...rprops}
      >
        <SidebarInner>{lprops.children}</SidebarInner>
      </SidebarContainer>
    </div>
  )
}

type SidebarMobileProps = ComponentProps<"div"> & {
  portalled: boolean
  side: SidebarSide
}

function SidebarMobile(props: SidebarMobileProps) {
  const { openMobile, setOpenMobile } = useSidebar()
  const [lprops, rprops] = splitProps(props, [
    "children",
    "dir",
    "portalled",
    "side",
  ])

  return (
    <Sheet.Root
      open={openMobile()}
      onOpenChange={(details) => setOpenMobile(details.open)}
    >
      <Sheet.Content
        dir={lprops.dir}
        side={lprops.side}
        portalled={lprops.portalled}
        showCloseButton={false}
        data-sidebar="sidebar"
        data-slot="sidebar"
        data-mobile="true"
        class="w-(--sidebar-width) bg-sidebar p-0 text-sidebar-fg [&>button]:hidden"
        style={{ "--sidebar-width": SIDEBAR_WIDTH_MOBILE }}
        {...rprops}
      >
        <Sheet.Header class="sr-only">
          <Sheet.Title>Sidebar</Sheet.Title>
          <Sheet.Description>Displays the mobile sidebar.</Sheet.Description>
        </Sheet.Header>
        <div class="flex h-full w-full flex-col">{lprops.children}</div>
      </Sheet.Content>
    </Sheet.Root>
  )
}

export function Sidebar(props: SidebarProps) {
  const { isMobile } = useSidebar()
  const [lprops, rprops] = splitProps(props, [
    "children",
    "class",
    "collapsible",
    "dir",
    "portalled",
    "side",
    "variant",
  ])
  const side = () => lprops.side ?? "left"
  const variant = () => lprops.variant ?? "sidebar"
  const collapsible = () => lprops.collapsible ?? "offcanvas"

  return (
    <Show
      when={collapsible() !== "none"}
      fallback={
        <div
          data-slot="sidebar"
          dir={lprops.dir}
          class={cm("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-fg", lprops.class)}
          {...rprops}
        >
          {lprops.children}
        </div>
      }
    >
      <Show
        when={isMobile()}
        fallback={
          <SidebarDesktop
            collapsible={collapsible()}
            dir={lprops.dir}
            side={side()}
            variant={variant()}
            class={lprops.class}
            {...rprops}
          >
            {lprops.children}
          </SidebarDesktop>
        }
      >
        <SidebarMobile
          dir={lprops.dir}
          side={side()}
          portalled={lprops.portalled ?? true}
          {...rprops}
        >
          {lprops.children}
        </SidebarMobile>
      </Show>
    </Show>
  )
}

type SidebarClickHandler = JSX.EventHandlerUnion<HTMLButtonElement, MouseEvent>
type SidebarClickEvent = MouseEvent & {
  currentTarget: HTMLButtonElement
  target: Element
}

function callClickHandler(
  handler: SidebarClickHandler | undefined,
  event: SidebarClickEvent
) {
  if (typeof handler === "function") {
    handler(event)
  } else if (handler) {
    handler[0](handler[1], event)
  }
}

export type SidebarTriggerProps = ComponentProps<typeof Button>

export function SidebarTrigger(props: SidebarTriggerProps) {
  const { toggleSidebar } = useSidebar()
  const [lprops, rprops] = splitProps(props, ["class", "onClick"])

  const handleClick = (event: SidebarClickEvent) => {
    callClickHandler(lprops.onClick, event)
    toggleSidebar()
  }

  return (
    <Button
      data-sidebar="trigger"
      data-slot="sidebar-trigger"
      scheme="ghost"
      size="icon-sm"
      class={lprops.class}
      onClick={handleClick}
      {...rprops}
    >
      <PanelLeftIcon />
      <span class="sr-only">Toggle Sidebar</span>
    </Button>
  )
}

export type SidebarRailProps = ComponentProps<"button">

export function SidebarRail(props: SidebarRailProps) {
  const { toggleSidebar } = useSidebar()
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <button
      data-sidebar="rail"
      data-slot="sidebar-rail"
      aria-label="Toggle Sidebar"
      tabIndex={-1}
      onClick={toggleSidebar}
      title="Toggle Sidebar"
      class={cm("absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] hover:after:bg-sidebar-border sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2 in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize [[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full hover:group-data-[collapsible=offcanvas]:bg-sidebar [[data-side=left][data-collapsible=offcanvas]_&]:-right-2 [[data-side=right][data-collapsible=offcanvas]_&]:-left-2", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarInsetProps = ComponentProps<"main">

export function SidebarInset(props: SidebarInsetProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <main
      data-slot="sidebar-inset"
      class={cm("relative flex w-full flex-1 flex-col bg-bg md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarInputProps = ComponentProps<typeof Input>

export function SidebarInput(props: SidebarInputProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Input
      data-slot="sidebar-input"
      data-sidebar="input"
      class={cm("h-8 w-full bg-bg shadow-none", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarHeaderProps = ComponentProps<"div">

export function SidebarHeader(props: SidebarHeaderProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="sidebar-header"
      data-sidebar="header"
      class={cm("flex flex-col gap-2 p-2", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarFooterProps = ComponentProps<"div">

export function SidebarFooter(props: SidebarFooterProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="sidebar-footer"
      data-sidebar="footer"
      class={cm("flex flex-col gap-2 p-2", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarSeparatorProps = ComponentProps<typeof Separator>

export function SidebarSeparator(props: SidebarSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <Separator
      data-slot="sidebar-separator"
      data-sidebar="separator"
      class={cm("mx-2 w-auto bg-sidebar-border", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarContentProps = ComponentProps<"div">

export function SidebarContent(props: SidebarContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="sidebar-content"
      data-sidebar="content"
      class={cm("no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto group-data-[collapsible=icon]:overflow-hidden", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarGroupProps = ComponentProps<"div">

export function SidebarGroup(props: SidebarGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="sidebar-group"
      data-sidebar="group"
      class={cm("relative flex w-full min-w-0 flex-col p-2", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarGroupLabelProps = ComponentProps<"div"> & {
  as?: PolymorphicElement
  asChild?: PolymorphicRender
}

export function SidebarGroupLabel(props: SidebarGroupLabelProps) {
  const [lprops, rprops] = splitProps(props, ["as", "asChild", "class"])
  const mergedProps = mergeProps(rprops, {
    get class() {
      return cm("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-fg/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", lprops.class)
    },
    "data-slot": "sidebar-group-label",
    "data-sidebar": "group-label",
  })

  return renderPolymorphic(lprops, "div", mergedProps)
}

export type SidebarGroupActionProps = ComponentProps<"button"> & {
  as?: PolymorphicElement
  asChild?: PolymorphicRender
  href?: string
}

export function SidebarGroupAction(props: SidebarGroupActionProps) {
  const [lprops, rprops] = splitProps(props, ["as", "asChild", "class"])
  const mergedProps = mergeProps(rprops, {
    get class() {
      return cm("absolute top-3.5 right-3 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-fg ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-fg focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0", lprops.class)
    },
    "data-slot": "sidebar-group-action",
    "data-sidebar": "group-action",
  })

  return renderPolymorphic(lprops, "button", mergedProps)
}

export type SidebarGroupContentProps = ComponentProps<"div">

export function SidebarGroupContent(props: SidebarGroupContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="sidebar-group-content"
      data-sidebar="group-content"
      class={cm("w-full text-sm", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarMenuProps = ComponentProps<"ul">

export function SidebarMenu(props: SidebarMenuProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ul
      data-slot="sidebar-menu"
      data-sidebar="menu"
      class={cm("flex w-full min-w-0 flex-col gap-0", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarMenuItemProps = ComponentProps<"li">

export function SidebarMenuItem(props: SidebarMenuItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <li
      data-slot="sidebar-menu-item"
      data-sidebar="menu-item"
      class={cm("group/menu-item relative", lprops.class)}
      {...rprops}
    />
  )
}

export const sidebarMenuButtonCva = defineCvaConfig({
  variants: {
    variant: {
      default: "hover:bg-sidebar-accent hover:text-sidebar-accent-fg",
      outline: "bg-bg shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-fg hover:shadow-[0_0_0_1px_var(--sidebar-accent)]",
    },
    size: {
      default: "h-8 text-sm",
      sm: "h-7 text-xs",
      lg: "h-12 text-sm group-data-[collapsible=icon]:p-0!",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const sidebarMenuButtonVariants = cva(
  "peer/menu-button group/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-fg focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-fg disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-fg data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-fg [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate",
  sidebarMenuButtonCva
)

export type SidebarMenuButtonVariants = VariantProps<
  typeof sidebarMenuButtonVariants
>

export type SidebarMenuButtonProps = ComponentProps<"button"> &
  SidebarMenuButtonVariants & {
    as?: PolymorphicElement
    asChild?: PolymorphicRender
    href?: string
    isActive?: boolean
    tooltip?: string | TooltipContentProps
  }

type ResolvedTooltip = {
  content: JSX.Element | string
  contentProps?: TooltipContentProps
}

function resolveTooltip(
  tooltip: string | TooltipContentProps
): ResolvedTooltip {
  if (typeof tooltip === "string") {
    return { content: tooltip }
  }

  const { children, ...contentProps } = tooltip
  return { content: children ?? "", contentProps }
}

type SidebarMenuButtonTooltipProps = {
  tooltip: string | TooltipContentProps
  polymorphic: { as?: PolymorphicElement; asChild?: PolymorphicRender }
  mergedProps: Record<string, unknown>
}

function SidebarMenuButtonTooltip(props: SidebarMenuButtonTooltipProps) {
  const { content, contentProps } = resolveTooltip(props.tooltip)

  return (
    <Tooltip
      positioning={{ placement: "right" }}
      content={content}
      contentProps={contentProps}
      trigger={(triggerProps) =>
        renderPolymorphic(
          props.polymorphic,
          "button",
          mergeProps(triggerProps(), props.mergedProps)
        )
      }
    />
  )
}

export function SidebarMenuButton(props: SidebarMenuButtonProps) {
  const { isMobile, state } = useSidebar()
  const [lprops, rprops] = splitProps(props, [
    "as",
    "asChild",
    "class",
    "isActive",
    "size",
    "tooltip",
    "variant",
  ])
  const mergedProps = mergeProps(rprops, {
    get class() {
      return cm(
        sidebarMenuButtonVariants({
          variant: lprops.variant,
          size: lprops.size,
        }),
        lprops.class
      )
    },
    get "data-active"() {
      return lprops.isActive ? "" : undefined
    },
    get "data-size"() {
      return lprops.size ?? "default"
    },
    "data-slot": "sidebar-menu-button",
    "data-sidebar": "menu-button",
  })
  const showTooltip = () =>
    lprops.tooltip !== undefined && state() === "collapsed" && !isMobile()

  return (
    <Show
      when={showTooltip()}
      fallback={renderPolymorphic(lprops, "button", mergedProps)}
    >
      <SidebarMenuButtonTooltip
        tooltip={lprops.tooltip!}
        polymorphic={lprops}
        mergedProps={mergedProps}
      />
    </Show>
  )
}

export type SidebarMenuActionProps = ComponentProps<"button"> & {
  as?: PolymorphicElement
  asChild?: PolymorphicRender
  href?: string
  showOnHover?: boolean
}

export function SidebarMenuAction(props: SidebarMenuActionProps) {
  const [lprops, rprops] = splitProps(props, [
    "as",
    "asChild",
    "class",
    "showOnHover",
  ])
  const mergedProps = mergeProps(rprops, {
    get class() {
      return cm(
        "absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-fg ring-sidebar-ring outline-hidden transition-transform group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-fg peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 after:absolute after:-inset-2 hover:bg-sidebar-accent hover:text-sidebar-accent-fg focus-visible:ring-2 md:after:hidden [&>svg]:size-4 [&>svg]:shrink-0",
        lprops.showOnHover
          ? "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-active/menu-button:text-sidebar-accent-fg aria-expanded:opacity-100 md:opacity-0"
          : undefined,
        lprops.class
      )
    },
    "data-slot": "sidebar-menu-action",
    "data-sidebar": "menu-action",
  })

  return renderPolymorphic(lprops, "button", mergedProps)
}

export type SidebarMenuBadgeProps = ComponentProps<"div">

export function SidebarMenuBadge(props: SidebarMenuBadgeProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="sidebar-menu-badge"
      data-sidebar="menu-badge"
      class={cm("pointer-events-none absolute right-1 flex h-5 min-w-5 items-center justify-center rounded-md px-1 text-xs font-medium text-sidebar-fg tabular-nums select-none group-data-[collapsible=icon]:hidden peer-hover/menu-button:text-sidebar-accent-fg peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 peer-data-active/menu-button:text-sidebar-accent-fg", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarMenuSkeletonProps = ComponentProps<"div"> & {
  showIcon?: boolean
}

export function SidebarMenuSkeleton(props: SidebarMenuSkeletonProps) {
  const [lprops, rprops] = splitProps(props, ["class", "showIcon"])
  const [width, setWidth] = createSignal("50%")

  onMount(() => {
    setWidth(`${Math.floor(Math.random() * 40) + 50}%`)
  })

  return (
    <div
      data-slot="sidebar-menu-skeleton"
      data-sidebar="menu-skeleton"
      class={cm("flex h-8 items-center gap-2 rounded-md px-2", lprops.class)}
      {...rprops}
    >
      <Show when={lprops.showIcon}>
        <Skeleton
          class="size-4 rounded-md"
          data-sidebar="menu-skeleton-icon"
        />
      </Show>
      <Skeleton
        class="h-4 max-w-(--skeleton-width) flex-1"
        data-sidebar="menu-skeleton-text"
        style={{ "--skeleton-width": width() }}
      />
    </div>
  )
}

export type SidebarMenuSubProps = ComponentProps<"ul">

export function SidebarMenuSub(props: SidebarMenuSubProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ul
      data-slot="sidebar-menu-sub"
      data-sidebar="menu-sub"
      class={cm("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 group-data-[collapsible=icon]:hidden", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarMenuSubItemProps = ComponentProps<"li">

export function SidebarMenuSubItem(props: SidebarMenuSubItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <li
      data-slot="sidebar-menu-sub-item"
      data-sidebar="menu-sub-item"
      class={cm("group/menu-sub-item relative", lprops.class)}
      {...rprops}
    />
  )
}

export type SidebarMenuSubButtonProps = ComponentProps<"a"> & {
  as?: PolymorphicElement
  asChild?: PolymorphicRender
  size?: "sm" | "md"
  isActive?: boolean
}

export function SidebarMenuSubButton(props: SidebarMenuSubButtonProps) {
  const [lprops, rprops] = splitProps(props, [
    "as",
    "asChild",
    "class",
    "isActive",
    "size",
  ])
  const mergedProps = mergeProps(rprops, {
    get class() {
      return cm("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-fg ring-sidebar-ring outline-hidden group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-fg focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-fg disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[size=md]:text-sm data-[size=sm]:text-xs data-active:bg-sidebar-accent data-active:text-sidebar-accent-fg [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-fg", lprops.class)
    },
    get "data-active"() {
      return lprops.isActive ? "" : undefined
    },
    get "data-size"() {
      return lprops.size ?? "md"
    },
    "data-slot": "sidebar-menu-sub-button",
    "data-sidebar": "menu-sub-button",
  })

  return renderPolymorphic(lprops, "a", mergedProps)
}
