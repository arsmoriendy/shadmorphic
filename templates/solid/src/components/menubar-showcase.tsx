"use client"

import { createSignal } from "solid-js"
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarGroup,
  MenubarItem,
  MenubarLabel,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarTrigger,
} from "#/components/ui/menubar"

export default function MenubarShowcase() {
  const [showBookmarks, setShowBookmarks] = createSignal(true)
  const [showFullUrls, setShowFullUrls] = createSignal(false)
  const [insetChecked, setInsetChecked] = createSignal(false)
  const [sort, setSort] = createSignal("name")

  return (
    <div class="flex flex-col gap-8">
      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <Menubar class="w-fit">
          <MenubarMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent portalled={false}>
              <MenubarGroup>
                <MenubarLabel>File</MenubarLabel>
                <MenubarItem value="new-tab">New tab</MenubarItem>
                <MenubarItem value="new-window">New window</MenubarItem>
                <MenubarItem value="open" inset>
                  Open
                </MenubarItem>
              </MenubarGroup>
              <MenubarSeparator />
              <MenubarItem value="print">Print</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent portalled={false}>
              <MenubarItem value="undo">Undo</MenubarItem>
              <MenubarItem value="redo">Redo</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent portalled={false}>
              <MenubarItem value="zoom-in">Zoom in</MenubarItem>
              <MenubarItem value="zoom-out">Zoom out</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Checkbox and radio</h2>
        <Menubar class="w-fit">
          <MenubarMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
            <MenubarTrigger>View</MenubarTrigger>
            <MenubarContent portalled={false}>
              <MenubarCheckboxItem
                value="bookmarks"
                checked={showBookmarks()}
                onCheckedChange={(checked) => setShowBookmarks(checked)}
              >
                Show bookmarks
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                value="full-urls"
                checked={showFullUrls()}
                onCheckedChange={(checked) => setShowFullUrls(checked)}
              >
                Show full URLs
              </MenubarCheckboxItem>
              <MenubarCheckboxItem
                value="inset"
                inset
                checked={insetChecked()}
                onCheckedChange={(checked) => setInsetChecked(checked)}
              >
                Inset checkbox
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarRadioGroup
                value={sort()}
                onValueChange={(details) => setSort(details.value)}
              >
                <MenubarRadioItem value="name">Name</MenubarRadioItem>
                <MenubarRadioItem value="date">Date modified</MenubarRadioItem>
                <MenubarRadioItem value="size">Size</MenubarRadioItem>
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </section>

      <section class="flex min-h-64 flex-col gap-2 pr-64">
        <h2 class="text-sm font-medium">Submenu</h2>
        <Menubar class="w-fit">
          <MenubarMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
            <MenubarTrigger>File</MenubarTrigger>
            <MenubarContent portalled={false}>
              <MenubarItem value="new-tab">New tab</MenubarItem>
              <MenubarSub open={true}>
                <MenubarSubTrigger>Share</MenubarSubTrigger>
                <MenubarSubContent portalled={false}>
                  <MenubarItem value="email">Email</MenubarItem>
                  <MenubarItem value="message">Message</MenubarItem>
                  <MenubarItem value="link">Copy link</MenubarItem>
                </MenubarSubContent>
              </MenubarSub>
              <MenubarItem value="save">Save</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Shortcut and destructive</h2>
        <Menubar class="w-fit">
          <MenubarMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
            <MenubarTrigger>Edit</MenubarTrigger>
            <MenubarContent portalled={false}>
              <MenubarItem value="undo">
                Undo
                <MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem value="redo">
                Redo
                <MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem value="duplicate" disabled>
                Duplicate
              </MenubarItem>
              <MenubarItem value="archive" variant="destructive">
                Archive
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Namespace</h2>
        <Menubar class="w-fit">
          <Menubar.Menu open={true} positioning={{ offset: { mainAxis: 4 } }}>
            <Menubar.Trigger>View</Menubar.Trigger>
            <Menubar.Content portalled={false}>
              <Menubar.Item value="reload">Reload</Menubar.Item>
              <Menubar.Separator />
              <Menubar.Item value="fullscreen">Full screen</Menubar.Item>
            </Menubar.Content>
          </Menubar.Menu>
        </Menubar>
      </section>
    </div>
  )
}
