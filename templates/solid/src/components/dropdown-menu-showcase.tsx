"use client"

import { createSignal } from "solid-js"
import { Button } from "#/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "#/components/ui/dropdown-menu"

export default function DropdownMenuShowcase() {
  const [showBookmarks, setShowBookmarks] = createSignal(true)
  const [showFullUrls, setShowFullUrls] = createSignal(false)
  const [insetChecked, setInsetChecked] = createSignal(false)
  const [sort, setSort] = createSignal("name")

  return (
    <div class="flex flex-col gap-8">
      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open menu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuItem value="new-file">New file</DropdownMenuItem>
            <DropdownMenuItem value="new-folder">New folder</DropdownMenuItem>
            <DropdownMenuItem value="open">Open</DropdownMenuItem>
            <DropdownMenuItem value="save">Save</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Label and group</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open grouped menu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuGroup>
              <DropdownMenuLabel>File</DropdownMenuLabel>
              <DropdownMenuItem value="new-file">New file</DropdownMenuItem>
              <DropdownMenuItem value="new-folder">New folder</DropdownMenuItem>
              <DropdownMenuItem value="open" inset>
                Open
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuLabel inset>Edit</DropdownMenuLabel>
              <DropdownMenuItem value="undo">Undo</DropdownMenuItem>
              <DropdownMenuItem value="redo">Redo</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Checkbox items</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open checkbox menu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuCheckboxItem
              value="bookmarks"
              checked={showBookmarks()}
              onCheckedChange={(checked) => setShowBookmarks(checked)}
            >
              Show bookmarks
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              value="full-urls"
              checked={showFullUrls()}
              onCheckedChange={(checked) => setShowFullUrls(checked)}
            >
              Show full URLs
            </DropdownMenuCheckboxItem>
            <DropdownMenuCheckboxItem
              value="inset"
              inset
              checked={insetChecked()}
              onCheckedChange={(checked) => setInsetChecked(checked)}
            >
              Inset checkbox
            </DropdownMenuCheckboxItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Radio group</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open radio menu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuRadioGroup
              value={sort()}
              onValueChange={(details) => setSort(details.value)}
            >
              <DropdownMenuRadioItem value="name">Name</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="date">
                Date modified
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="size">Size</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Shortcut and separator</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open shortcut menu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuItem value="undo">
              Undo
              <DropdownMenuShortcut>⌘Z</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem value="redo">
              Redo
              <DropdownMenuShortcut>⇧⌘Z</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem value="cut">
              Cut
              <DropdownMenuShortcut>⌘X</DropdownMenuShortcut>
            </DropdownMenuItem>
            <DropdownMenuItem value="copy">
              Copy
              <DropdownMenuShortcut>⌘C</DropdownMenuShortcut>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2 pr-64">
        <h2 class="text-sm font-medium">Submenu</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open submenu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuItem value="new-file">New file</DropdownMenuItem>
            <DropdownMenuSub open={true}>
              <DropdownMenuSubTrigger>Share</DropdownMenuSubTrigger>
              <DropdownMenuSubContent portalled={false}>
                <DropdownMenuItem value="email">Email</DropdownMenuItem>
                <DropdownMenuItem value="message">Message</DropdownMenuItem>
                <DropdownMenuItem value="link">Copy link</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
            <DropdownMenuItem value="save">Save</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <section class="flex min-h-64 flex-col gap-2">
        <h2 class="text-sm font-medium">Destructive and disabled</h2>
        <DropdownMenu open={true} positioning={{ offset: { mainAxis: 4 } }}>
          <DropdownMenuTrigger
            asChild={(triggerProps) => (
              <Button {...triggerProps()} scheme="outline" size="sm">
                Open destructive menu
              </Button>
            )}
          />
          <DropdownMenuContent portalled={false}>
            <DropdownMenuItem value="rename">Rename</DropdownMenuItem>
            <DropdownMenuItem value="duplicate" disabled>
              Duplicate
            </DropdownMenuItem>
            <DropdownMenuItem value="archive" variant="destructive">
              Archive
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem value="delete" variant="destructive">
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>
    </div>
  )
}
