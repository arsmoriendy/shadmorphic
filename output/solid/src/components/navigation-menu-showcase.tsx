import { For } from "solid-js"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "#/components/ui/navigation-menu"

type LinkItem = {
  href: string
  title: string
  description: string
}

const gettingStarted: LinkItem[] = [
  {
    href: "#introduction",
    title: "Introduction",
    description: "Re-usable components built with Tailwind CSS.",
  },
  {
    href: "#installation",
    title: "Installation",
    description: "How to install dependencies and structure your app.",
  },
  {
    href: "#typography",
    title: "Typography",
    description: "Styles for headings, paragraphs, lists...etc",
  },
]

const components: LinkItem[] = [
  {
    href: "/components/alert-dialog",
    title: "Alert Dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    href: "/components/hover-card",
    title: "Hover Card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    href: "/components/progress",
    title: "Progress",
    description:
      "Displays an indicator showing the completion progress of a task.",
  },
  {
    href: "/components/scroll-area",
    title: "Scroll Area",
    description: "Visually or semantically separates content.",
  },
  {
    href: "/components/tabs",
    title: "Tabs",
    description:
      "A set of layered sections of content displayed one at a time.",
  },
  {
    href: "/components/tooltip",
    title: "Tooltip",
    description:
      "A popup that displays information related to an element on hover or focus.",
  },
]

export default function NavigationMenuShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <FullMenu />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Open state</h2>
        <FullMenu defaultValue="getting-started" />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Current and disabled</h2>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="home">
              <NavigationMenuLink
                href="#home"
                current
                class={navigationMenuTriggerStyle()}
              >
                Home
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem value="disabled" disabled>
              <NavigationMenuTrigger>Disabled</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul class="w-64">
                  <li>
                    <NavigationMenuLink href="#disabled">
                      This item never opens.
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </section>
    </div>
  )
}

function FullMenu(props: { defaultValue?: string }) {
  return (
    <NavigationMenu
      {...(props.defaultValue ? { defaultValue: props.defaultValue } : {})}
    >
      <NavigationMenuList>
        <NavigationMenuItem value="getting-started">
          <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="w-96">
              <For each={gettingStarted}>
                {(item) => (
                  <li>
                    <NavigationMenuLink href={item.href}>
                      <div class="flex flex-col gap-1 text-sm">
                        <div class="leading-none font-medium">{item.title}</div>
                        <div class="line-clamp-2 text-muted-fg">
                          {item.description}
                        </div>
                      </div>
                    </NavigationMenuLink>
                  </li>
                )}
              </For>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="components">
          <NavigationMenuTrigger>Components</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul
              class="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2
                lg:w-[600px]"
            >
              <For each={components}>
                {(item) => (
                  <li>
                    <NavigationMenuLink href={item.href}>
                      <div class="flex flex-col gap-1 text-sm">
                        <div class="leading-none font-medium">{item.title}</div>
                        <p
                          class="line-clamp-2 text-sm leading-snug
                            text-muted-fg"
                        >
                          {item.description}
                        </p>
                      </div>
                    </NavigationMenuLink>
                  </li>
                )}
              </For>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="with-icon">
          <NavigationMenuTrigger>With Icon</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul class="grid w-[200px]">
              <li>
                <NavigationMenuLink href="#backlog">
                  <CircleAlertIcon />
                  Backlog
                </NavigationMenuLink>
                <NavigationMenuLink href="#todo">
                  <CircleDashedIcon />
                  To Do
                </NavigationMenuLink>
                <NavigationMenuLink href="#done">
                  <CircleCheckIcon />
                  Done
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem value="docs">
          <NavigationMenuLink href="#docs" class={navigationMenuTriggerStyle()}>
            Docs
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  )
}

function CircleAlertIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8v4" />
      <path d="M12 16h.01" />
    </svg>
  )
}

function CircleDashedIcon() {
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
      <path d="M10.1 2.18a9.93 9.93 0 0 1 3.8 0" />
      <path d="M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7" />
      <path d="M21.82 10.1a9.93 9.93 0 0 1 0 3.8" />
      <path d="M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69" />
      <path d="M13.9 21.82a9.94 9.94 0 0 1-3.8 0" />
      <path d="M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7" />
      <path d="M2.18 13.9a9.93 9.93 0 0 1 0-3.8" />
      <path d="M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69" />
    </svg>
  )
}

function CircleCheckIcon() {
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
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}
