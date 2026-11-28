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
      class={cm("<< cm_input_otp_cva >>", lprops.class)}
      {...rprops}
    >
      <PinInput.HiddenInput />
      <PinInput.Control class="<< cm_input_otp_control_cva >>">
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
      class={cm("<< cm_input_otp_group_cva >>", lprops.class)}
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
      class="<< cm_input_otp_slot_wrapper_cva >>"
      onFocusIn={() => setFocused(true)}
      onFocusOut={() => setFocused(false)}
    >
      <PinInput.Input
        spellcheck={false}
        class={cm("<< cm_input_otp_slot_cva >>", lprops.class)}
        {...rprops}
      />
      <Show when={showCaret()}>
        <div class="<< cm_input_otp_caret_wrapper_cva >>">
          <div class="<< cm_input_otp_caret_cva >>" />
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
      class={cm("<< cm_input_otp_separator_cva >>", lprops.class)}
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
