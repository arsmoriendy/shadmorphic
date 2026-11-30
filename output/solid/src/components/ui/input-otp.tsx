import { PinInput, usePinInputContext } from "@ark-ui/solid"
import { ComponentProps, createSignal, Show, splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type InputOTPProps = PinInput.RootProps

export function InputOTP(props: InputOTPProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children"])

  return (
    <PinInput.Root
      otp
      placeholder=""
      class={cm("flex items-center has-disabled:opacity-50", lprops.class)}
      {...rprops}
    >
      <PinInput.HiddenInput />
      <PinInput.Control class="flex items-center">
        {lprops.children}
      </PinInput.Control>
    </PinInput.Root>
  )
}

export type InputOTPGroupProps = ComponentProps<"div">

export function InputOTPGroup(props: InputOTPGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <div
      data-slot="input-otp-group"
      class={cm("flex items-center rounded-lg has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40", lprops.class)}
      {...rprops}
    />
  )
}

export type InputOTPSlotProps = PinInput.InputProps

export function InputOTPSlot(props: InputOTPSlotProps) {
  const [lprops, rprops] = splitProps(props, ["class"])
  const pinInput = usePinInputContext()
  const [focused, setFocused] = createSignal(false)
  const showCaret = () => focused() && !pinInput().value[rprops.index]

  return (
    <div
      class="relative flex first:[&>input]:rounded-l-lg first:[&>input]:border-l last:[&>input]:rounded-r-lg"
      onFocusIn={() => setFocused(true)}
      onFocusOut={() => setFocused(false)}
    >
      <PinInput.Input
        spellcheck={false}
        class={cm("relative flex size-8 items-center justify-center border-y border-r border-input text-center text-sm caret-transparent transition-all outline-none data-[disabled]:cursor-not-allowed data-[invalid]:border-destructive focus:z-10 focus:border-ring focus:ring-3 focus:ring-ring/50 focus:data-[invalid]:border-destructive focus:data-[invalid]:ring-destructive/20 dark:bg-input/30 dark:focus:data-[invalid]:ring-destructive/40", lprops.class)}
        {...rprops}
      />
      <Show when={showCaret()}>
        <div class="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div class="h-4 w-px animate-caret-blink bg-fg duration-1000" />
        </div>
      </Show>
    </div>
  )
}

export type InputOTPSeparatorProps = ComponentProps<"div">

export function InputOTPSeparator(props: InputOTPSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children"])

  return (
    <div
      data-slot="input-otp-separator"
      role="separator"
      class={cm("flex items-center [&_svg:not([class*='size-'])]:size-4", lprops.class)}
      {...rprops}
    >
      <MinusIcon />
    </div>
  )
}

function MinusIcon() {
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
      <path d="M5 12h14" />
    </svg>
  )
}
