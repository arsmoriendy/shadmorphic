import { For, JSX } from "solid-js"
import { Button } from "#/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarInput,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "#/components/ui/sidebar"

type IconProps = {
  class?: string
}

function Icon(props: IconProps & { children: JSX.Element }) {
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
      class={props.class}
    >
      {props.children}
    </svg>
  )
}

function DashboardIcon() {
  return (
    <Icon>
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </Icon>
  )
}

function InboxIcon() {
  return (
    <Icon>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </Icon>
  )
}

function CalendarIcon() {
  return (
    <Icon>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
    </Icon>
  )
}

function FolderIcon() {
  return (
    <Icon>
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
    </Icon>
  )
}

function SettingsIcon() {
  return (
    <Icon>
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  )
}

function UserIcon() {
  return (
    <Icon>
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </Icon>
  )
}

function LogOutIcon() {
  return (
    <Icon>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <polyline points="16 17 21 12 16 7" />
      <line x1="21" x2="9" y1="12" y2="12" />
    </Icon>
  )
}

function CommandIcon() {
  return (
    <Icon>
      <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
    </Icon>
  )
}

function ChevronsUpDownIcon(props: IconProps) {
  return (
    <Icon class={props.class}>
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </Icon>
  )
}

function PlusIcon() {
  return (
    <Icon>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </Icon>
  )
}

function MoreHorizontalIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </Icon>
  )
}

const metrics = [
  { label: "Active projects", value: "12" },
  { label: "Open issues", value: "48" },
  { label: "Deploys today", value: "7" },
]

function tooltipFor(enabled: boolean | undefined, label: string) {
  return enabled ? { children: label, portalled: false } : undefined
}

type SidebarPreviewProps = {
  defaultOpen?: boolean
  children: JSX.Element
}

function SidebarPreview(props: SidebarPreviewProps) {
  return (
    <div class="relative h-[36rem] w-full overflow-hidden [contain:layout]">
      <SidebarProvider class="h-full min-h-0!" defaultOpen={props.defaultOpen}>
        {props.children}
      </SidebarProvider>
    </div>
  )
}

function TeamSwitcher() {
  return (
    <DropdownMenu positioning={{ offset: { mainAxis: 4 } }}>
      <DropdownMenuTrigger
        asChild={(triggerProps) => (
          <SidebarMenuButton size="lg" {...triggerProps()}>
            <div
              class="flex aspect-square size-8 items-center justify-center
                rounded-lg bg-sidebar-primary text-sidebar-primary-fg"
            >
              <CommandIcon />
            </div>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-medium">Acme Inc</span>
              <span class="truncate text-xs text-muted-fg">Enterprise</span>
            </div>
            <ChevronsUpDownIcon class="ml-auto" />
          </SidebarMenuButton>
        )}
      />
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Teams</DropdownMenuLabel>
          <DropdownMenuItem value="acme">Acme Inc</DropdownMenuItem>
          <DropdownMenuItem value="beta">Beta Labs</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem value="add-team">Add team</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function NavUser() {
  return (
    <DropdownMenu
      positioning={{ placement: "right-end", offset: { mainAxis: 8 } }}
    >
      <DropdownMenuTrigger
        asChild={(triggerProps) => (
          <SidebarMenuButton size="lg" {...triggerProps()}>
            <div
              class="flex aspect-square size-8 items-center justify-center
                rounded-lg bg-muted text-muted-fg"
            >
              <UserIcon />
            </div>
            <div class="grid flex-1 text-left text-sm leading-tight">
              <span class="truncate font-medium">Ada Lovelace</span>
              <span class="truncate text-xs text-muted-fg">
                ada@example.com
              </span>
            </div>
            <ChevronsUpDownIcon class="ml-auto" />
          </SidebarMenuButton>
        )}
      />
      <DropdownMenuContent class="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuItem value="account">Account</DropdownMenuItem>
          <DropdownMenuItem value="billing">Billing</DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem value="sign-out">
          <LogOutIcon />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function InboxMenu() {
  return (
    <DropdownMenu
      positioning={{ placement: "right-start", offset: { mainAxis: 8 } }}
    >
      <DropdownMenuTrigger
        asChild={(triggerProps) => (
          <SidebarMenuAction {...triggerProps()} showOnHover>
            <MoreHorizontalIcon />
            <span class="sr-only">More</span>
          </SidebarMenuAction>
        )}
      />
      <DropdownMenuContent class="w-48">
        <DropdownMenuItem value="mark-read">Mark as read</DropdownMenuItem>
        <DropdownMenuItem value="archive">Archive</DropdownMenuItem>
        <DropdownMenuItem value="delete" variant="destructive">
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

type AppSidebarProps = {
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
  tooltips?: boolean
}

function AppSidebar(props: AppSidebarProps) {
  const tooltip = (label: string) => tooltipFor(props.tooltips, label)

  return (
    <Sidebar
      variant={props.variant}
      collapsible={props.collapsible}
      portalled={false}
      class="h-full!"
    >
      <SidebarHeader>
        <TeamSwitcher />
        <SidebarInput placeholder="Search" aria-label="Search" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarGroupAction aria-label="Add project">
            <PlusIcon />
          </SidebarGroupAction>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive tooltip={tooltip("Dashboard")}>
                  <DashboardIcon />
                  <span>Dashboard</span>
                </SidebarMenuButton>
                <SidebarMenuBadge>12</SidebarMenuBadge>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={tooltip("Inbox")}>
                  <InboxIcon />
                  <span>Inbox</span>
                </SidebarMenuButton>
                <InboxMenu />
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={tooltip("Calendar")}>
                  <CalendarIcon />
                  <span>Calendar</span>
                </SidebarMenuButton>
                <SidebarMenuSub>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#" isActive>
                      <span>Upcoming</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                  <SidebarMenuSubItem>
                    <SidebarMenuSubButton href="#" size="sm">
                      <span>Past events</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                </SidebarMenuSub>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={tooltip("Projects")}>
                  <FolderIcon />
                  <span>Projects</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton tooltip={tooltip("Settings")}>
                  <SettingsIcon />
                  <span>Settings</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <NavUser />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}

function InsetHeader(props: { title: string }) {
  return (
    <header
      class="flex h-14 shrink-0 items-center gap-2 border-b border-border px-4"
    >
      <SidebarTrigger />
      <SidebarSeparator orientation="vertical" class="mr-1 h-4!" />
      <h1 class="text-sm font-medium">{props.title}</h1>
      <Button scheme="outline" size="sm" class="ml-auto">
        Share
      </Button>
    </header>
  )
}

function InsetContent(props: { title: string }) {
  return (
    <SidebarInset>
      <InsetHeader title={props.title} />
      <div class="flex flex-1 flex-col gap-4 p-4">
        <div class="grid gap-4 md:grid-cols-3">
          <For each={metrics}>
            {(metric) => (
              <div class="rounded-xl border border-border bg-bg p-4">
                <div class="text-xs text-muted-fg">{metric.label}</div>
                <div class="mt-2 text-2xl font-semibold tabular-nums">
                  {metric.value}
                </div>
              </div>
            )}
          </For>
        </div>
        <div
          class="flex min-h-40 flex-1 flex-col rounded-xl border border-border
            bg-muted/40 p-4"
        >
          <div class="text-sm font-medium">Recent activity</div>
          <p class="mt-2 text-sm text-muted-fg">
            The sidebar keeps its state, remembers the last selection, and
            collapses to icons on narrow layouts.
          </p>
        </div>
      </div>
    </SidebarInset>
  )
}

function MenuButtonParts() {
  return (
    <SidebarProvider class="min-h-0!">
      <div class="flex w-full flex-col gap-6 p-4 md:grid md:grid-cols-2">
        <SidebarGroup>
          <SidebarGroupLabel>Variants and sizes</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <DashboardIcon />
                  <span>Default</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton variant="outline">
                  <InboxIcon />
                  <span>Outline</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="sm">
                  <CalendarIcon />
                  <span>Small</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton size="lg">
                  <SettingsIcon />
                  <span>Large</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton as="a" href="#">
                  <FolderIcon />
                  <span>Anchor via as</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild={(p) => <a href="#" {...p()} />}>
                  <UserIcon />
                  <span>Anchor via asChild</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <div class="flex flex-col gap-6">
          <SidebarGroup>
            <SidebarGroupLabel>Skeleton</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuSkeleton showIcon />
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuSkeleton />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarGroup>
            <SidebarGroupLabel>Sub buttons</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuSub>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#" size="md" isActive>
                        <span>Sub button md</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                    <SidebarMenuSubItem>
                      <SidebarMenuSubButton href="#" size="sm">
                        <span>Sub button sm</span>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  </SidebarMenuSub>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </div>
      </div>
    </SidebarProvider>
  )
}

export default function SidebarShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Default (offcanvas)</h2>
        <SidebarPreview>
          <AppSidebar variant="sidebar" collapsible="offcanvas" />
          <InsetContent title="Dashboard" />
        </SidebarPreview>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Icon collapsed</h2>
        <SidebarPreview defaultOpen={false}>
          <AppSidebar collapsible="icon" tooltips />
          <InsetContent title="Collapsed to icons" />
        </SidebarPreview>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Floating</h2>
        <SidebarPreview defaultOpen={false}>
          <AppSidebar variant="floating" collapsible="icon" tooltips />
          <InsetContent title="Floating sidebar" />
        </SidebarPreview>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Inset</h2>
        <SidebarPreview defaultOpen={false}>
          <AppSidebar variant="inset" collapsible="icon" tooltips />
          <InsetContent title="Inset sidebar" />
        </SidebarPreview>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Menu button variants and parts</h2>
        <MenuButtonParts />
      </section>
    </div>
  )
}
