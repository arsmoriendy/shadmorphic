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
  props: Accessor<Record<string, unknown>>,
) => JSX.Element

function renderPolymorphic(
  props: { as?: PolymorphicElement; asChild?: PolymorphicRender },
  defaultTag: PolymorphicElement,
  mergedProps: Record<string, unknown>,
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
    lprops.defaultOpen ?? true,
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
        class={cm("<< cm_sidebar_wrapper_cva >>", lprops.class)}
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
        "<< cm_sidebar_gap_cva >>",
        floating()
          ? "<< cm_sidebar_gap_floating_cva >>"
          : "<< cm_sidebar_gap_default_cva >>",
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
        "<< cm_sidebar_container_cva >>",
        floating()
          ? "<< cm_sidebar_container_floating_cva >>"
          : "<< cm_sidebar_container_default_cva >>",
        lprops.class,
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
      class={cm("<< cm_sidebar_inner_cva >>", lprops.class)}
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
      class="<< cm_sidebar_desktop_cva >>"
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
        class="<< cm_sidebar_mobile_content_cva >>"
        style={{ "--sidebar-width": SIDEBAR_WIDTH_MOBILE }}
        {...rprops}
      >
        <Sheet.Header class="sr-only">
          <Sheet.Title>Sidebar</Sheet.Title>
          <Sheet.Description>Displays the mobile sidebar.</Sheet.Description>
        </Sheet.Header>
        <div class="<< cm_sidebar_mobile_body_cva >>">{lprops.children}</div>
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
          class={cm("<< cm_sidebar_cva >>", lprops.class)}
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
  event: SidebarClickEvent,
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
      class={cm("<< cm_sidebar_rail_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_inset_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_input_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_header_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_footer_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_separator_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_content_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_group_cva >>", lprops.class)}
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
      return cm("<< cm_sidebar_group_label_cva >>", lprops.class)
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
      return cm("<< cm_sidebar_group_action_cva >>", lprops.class)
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
      class={cm("<< cm_sidebar_group_content_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_menu_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_menu_item_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export const sidebarMenuButtonCva = defineCvaConfig({
  variants: {
    variant: {
      default: "<< cm_sidebar_menu_button_variant_default_cva >>",
      outline: "<< cm_sidebar_menu_button_variant_outline_cva >>",
    },
    size: {
      default: "<< cm_sidebar_menu_button_size_default_cva >>",
      sm: "<< cm_sidebar_menu_button_size_sm_cva >>",
      lg: "<< cm_sidebar_menu_button_size_lg_cva >>",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
})

export const sidebarMenuButtonVariants = cva(
  "<< cm_sidebar_menu_button_cva >>",
  sidebarMenuButtonCva,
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
  tooltip: string | TooltipContentProps,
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
          mergeProps(triggerProps(), props.mergedProps),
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
        lprops.class,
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
    lprops.tooltip !== undefined &&
    state() === "collapsed" &&
    !isMobile()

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
        "<< cm_sidebar_menu_action_cva >>",
        lprops.showOnHover
          ? "<< cm_sidebar_menu_action_hover_cva >>"
          : undefined,
        lprops.class,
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
      class={cm("<< cm_sidebar_menu_badge_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_menu_skeleton_cva >>", lprops.class)}
      {...rprops}
    >
      <Show when={lprops.showIcon}>
        <Skeleton
          class="<< cm_sidebar_menu_skeleton_icon_cva >>"
          data-sidebar="menu-skeleton-icon"
        />
      </Show>
      <Skeleton
        class="<< cm_sidebar_menu_skeleton_text_cva >>"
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
      class={cm("<< cm_sidebar_menu_sub_cva >>", lprops.class)}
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
      class={cm("<< cm_sidebar_menu_sub_item_cva >>", lprops.class)}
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
      return cm("<< cm_sidebar_menu_sub_button_cva >>", lprops.class)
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
