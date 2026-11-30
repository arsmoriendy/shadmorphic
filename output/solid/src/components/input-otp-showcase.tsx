import { createSignal, For } from "solid-js"
import { Button } from "#/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "#/components/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
  type InputOTPProps,
} from "#/components/ui/input-otp"

const examples: { label: string; props: InputOTPProps }[] = [
  { label: "default", props: { count: 6 } },
  { label: "invalid", props: { count: 6, invalid: true } },
  { label: "disabled", props: { count: 6, disabled: true } },
  { label: "masked", props: { count: 6, mask: true } },
  { label: "alphanumeric", props: { count: 6, type: "alphanumeric" } },
  {
    label: "filled",
    props: { count: 6, defaultValue: ["1", "2", "3", "4", "5", "6"] },
  },
]

function Slots(props: { count: number; start?: number }) {
  return (
    <For each={Array.from({ length: props.count })}>
      {(_, index) => <InputOTPSlot index={(props.start ?? 0) + index()} />}
    </For>
  )
}

function ControlledExample() {
  const [value, setValue] = createSignal<string[]>([])

  return (
    <div class="flex flex-col gap-2">
      <InputOTP
        count={6}
        value={value()}
        onValueChange={(details) => setValue(details.value)}
      >
        <InputOTPGroup>
          <Slots count={6} />
        </InputOTPGroup>
      </InputOTP>
      <div class="flex items-center gap-2">
        <code class="bg-muted px-1 text-xs text-muted-fg">
          {value().join("") || "empty"}
        </code>
        <Button size="sm" scheme="outline" onClick={() => setValue([])}>
          Clear
        </Button>
      </div>
    </div>
  )
}

export default function InputOTPShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">States</h2>
        <table
          class="[&_td,&_th]: border-collapse [&_td,&_th]:border
            [&_td,&_th]:px-2 [&_td,&_th]:py-1"
        >
          <thead>
            <tr>
              <th>State</th>
              <th>Preview</th>
              <th>Props</th>
            </tr>
          </thead>
          <tbody>
            <For each={examples}>
              {(example) => (
                <tr>
                  <td>{example.label}</td>
                  <td>
                    <InputOTP {...example.props}>
                      <InputOTPGroup>
                        <Slots count={3} />
                      </InputOTPGroup>
                      <InputOTPSeparator />
                      <InputOTPGroup>
                        <Slots count={3} start={3} />
                      </InputOTPGroup>
                    </InputOTP>
                  </td>
                  <td>
                    <code class="bg-muted px-1 text-xs text-muted-fg">
                      {JSON.stringify(example.props)}
                    </code>
                  </td>
                </tr>
              )}
            </For>
          </tbody>
        </table>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Caret</h2>
        <p class="text-sm text-muted-fg">
          Focus an empty slot to see the blinking caret.
        </p>
        <InputOTP count={6} autoFocus>
          <InputOTPGroup>
            <Slots count={6} />
          </InputOTPGroup>
        </InputOTP>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Separator</h2>
        <InputOTP count={6}>
          <InputOTPGroup>
            <Slots count={3} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <Slots count={3} start={3} />
          </InputOTPGroup>
        </InputOTP>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Four digits</h2>
        <InputOTP count={4}>
          <InputOTPGroup>
            <Slots count={4} />
          </InputOTPGroup>
        </InputOTP>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Pattern</h2>
        <InputOTP count={4} pattern="[0-9]*">
          <InputOTPGroup>
            <Slots count={4} />
          </InputOTPGroup>
        </InputOTP>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">With label</h2>
        <Field id="otp-field" class="w-fit">
          <FieldLabel>One-time password</FieldLabel>
          <InputOTP ids={{ hiddenInput: "otp-field" }} count={6}>
            <InputOTPGroup>
              <Slots count={6} />
            </InputOTPGroup>
          </InputOTP>
          <FieldDescription>
            Enter the 6-digit code from your authenticator app.
          </FieldDescription>
        </Field>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Controlled</h2>
        <ControlledExample />
      </section>
    </div>
  )
}
