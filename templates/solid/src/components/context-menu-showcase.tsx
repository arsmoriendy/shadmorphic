"use client"

import { createSignal } from "solid-js"
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "#/components/ui/context-menu"

const triggerClass =
  "flex h-32 w-full cursor-context-menu items-center justify-center " +
  "rounded-md border border-dashed border-border text-sm text-muted-fg"

function TriggerArea(props: { children: string }) {
  return (
    <ContextMenuTrigger class={triggerClass}>
      {props.children}
    </ContextMenuTrigger>
  )
}

export default function ContextMenuShowcase() {
  const [showBookmarks, setShowBookmarks] = createSignal(true)
  const [showFullUrls, setShowFullUrls] = createSignal(false)
  const [insetChecked, setInsetChecked] = createSignal(false)
  const [sort, setSort] = createSignal("name")

  return (
    <div class="flex flex-col gap-8">
      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click here</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuItem value="new-file">New file</ContextMenuItem>
            <ContextMenuItem value="new-folder">New folder</ContextMenuItem>
            <ContextMenuItem value="open">Open</ContextMenuItem>
            <ContextMenuItem value="save">Save</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Label and group</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click for groups</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuGroup>
              <ContextMenuLabel>File</ContextMenuLabel>
              <ContextMenuItem value="new-file">New file</ContextMenuItem>
              <ContextMenuItem value="new-folder">New folder</ContextMenuItem>
              <ContextMenuItem value="open" inset>
                Open
              </ContextMenuItem>
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuGroup>
              <ContextMenuLabel inset>Edit</ContextMenuLabel>
              <ContextMenuItem value="undo">Undo</ContextMenuItem>
              <ContextMenuItem value="redo">Redo</ContextMenuItem>
            </ContextMenuGroup>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Checkbox items</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click for checkboxes</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuCheckboxItem
              value="bookmarks"
              checked={showBookmarks()}
              onCheckedChange={(checked) => setShowBookmarks(checked)}
            >
              Show bookmarks
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem
              value="full-urls"
              checked={showFullUrls()}
              onCheckedChange={(checked) => setShowFullUrls(checked)}
            >
              Show full URLs
            </ContextMenuCheckboxItem>
            <ContextMenuCheckboxItem
              value="inset"
              inset
              checked={insetChecked()}
              onCheckedChange={(checked) => setInsetChecked(checked)}
            >
              Inset checkbox
            </ContextMenuCheckboxItem>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Radio group</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click for radio items</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuRadioGroup
              value={sort()}
              onValueChange={(details) => setSort(details.value)}
            >
              <ContextMenuRadioItem value="name">Name</ContextMenuRadioItem>
              <ContextMenuRadioItem value="date">
                Date modified
              </ContextMenuRadioItem>
              <ContextMenuRadioItem value="size">Size</ContextMenuRadioItem>
            </ContextMenuRadioGroup>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Shortcut and separator</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click for shortcuts</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuItem value="undo">
              Undo
              <ContextMenuShortcut>⌘Z</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem value="redo">
              Redo
              <ContextMenuShortcut>⇧⌘Z</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem value="cut">
              Cut
              <ContextMenuShortcut>⌘X</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem value="copy">
              Copy
              <ContextMenuShortcut>⌘C</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2 pr-64">
        <h2 class="text-sm font-medium">Submenu</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click for a submenu</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuItem value="new-file">New file</ContextMenuItem>
            <ContextMenuSub open={true}>
              <ContextMenuSubTrigger>Share</ContextMenuSubTrigger>
              <ContextMenuSubContent portalled={false}>
                <ContextMenuItem value="email">Email</ContextMenuItem>
                <ContextMenuItem value="message">Message</ContextMenuItem>
                <ContextMenuItem value="link">Copy link</ContextMenuItem>
              </ContextMenuSubContent>
            </ContextMenuSub>
            <ContextMenuItem value="save">Save</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Destructive and disabled</h2>
        <ContextMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <TriggerArea>Right-click for destructive items</TriggerArea>
          <ContextMenuContent portalled={false}>
            <ContextMenuItem value="rename">Rename</ContextMenuItem>
            <ContextMenuItem value="duplicate" disabled>
              Duplicate
            </ContextMenuItem>
            <ContextMenuItem value="archive" variant="destructive">
              Archive
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem value="delete" variant="destructive">
              Delete
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Atomic parts</h2>
        <ContextMenu.Root open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <ContextMenu.Trigger class={triggerClass}>
            Right-click atomic
          </ContextMenu.Trigger>
          <ContextMenu.Content portalled={false}>
            <ContextMenu.Item value="profile">Profile</ContextMenu.Item>
            <ContextMenu.Item value="settings">Settings</ContextMenu.Item>
            <ContextMenu.Separator />
            <ContextMenu.Item value="logout" variant="destructive">
              Log out
            </ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Root>
      </section>
    </div>
  )
}
