import { Button } from "#/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "#/components/ui/alert-dialog"

function CameraIcon() {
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
      <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" />
      <circle cx="12" cy="13" r="3" />
    </svg>
  )
}

function WarningIcon() {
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
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  )
}

export default function AlertDialogShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper</h2>
        <AlertDialog
          portalled={false}
          trigger={(props) => <Button {...props()}>Open alert dialog</Button>}
          title="Delete chat?"
          description={
            "This will permanently delete the conversation and its " +
            "messages."
          }
          footer={
            <>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Delete</AlertDialogAction>
            </>
          }
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Wrapper with media</h2>
        <AlertDialog
          portalled={false}
          trigger={(props) => <Button {...props()}>Open with media</Button>}
          title="Allow access?"
          description="This app would like to use your camera and microphone."
          media={
            <AlertDialogMedia>
              <CameraIcon />
            </AlertDialogMedia>
          }
          footer={
            <>
              <AlertDialogCancel>Deny</AlertDialogCancel>
              <AlertDialogAction>Allow</AlertDialogAction>
            </>
          }
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Destructive action</h2>
        <AlertDialog
          portalled={false}
          trigger={(props) => (
            <Button {...props()} scheme="destructive">
              Delete account
            </Button>
          )}
          title="Delete account?"
          description={
            "This action cannot be undone. This will permanently delete " +
            "your account and remove your data from our servers."
          }
          footer={
            <>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction scheme="destructive">
                Delete account
              </AlertDialogAction>
            </>
          }
        />
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Parts</h2>
        <AlertDialog.Root role="alertdialog">
          <AlertDialogTrigger
            asChild={(props) => <Button {...props()}>Open composed</Button>}
          />
          <AlertDialogContent portalled={false}>
            <AlertDialogHeader>
              <AlertDialogMedia>
                <WarningIcon />
              </AlertDialogMedia>
              <AlertDialogTitle>Unsaved changes</AlertDialogTitle>
              <AlertDialogDescription>
                You have unsaved changes. Leaving this page will discard them.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Stay</AlertDialogCancel>
              <AlertDialogAction>Leave</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog.Root>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Small size</h2>
        <AlertDialog.Root role="alertdialog">
          <AlertDialogTrigger
            asChild={(props) => <Button {...props()}>Open small alert</Button>}
          />
          <AlertDialogContent portalled={false} size="sm">
            <AlertDialogHeader>
              <AlertDialogTitle>Clear all?</AlertDialogTitle>
              <AlertDialogDescription>
                This removes every item from the current view.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction>Clear</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog.Root>
      </section>
    </div>
  )
}
