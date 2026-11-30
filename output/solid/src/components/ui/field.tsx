import { Field as FieldPrimitive, ark } from "@ark-ui/solid"
import { cva, VariantProps } from "class-variance-authority"
import {
  ComponentProps,
  For,
  JSX,
  Show,
  createMemo,
  splitProps,
} from "solid-js"
import { Separator } from "#/components/ui/separator"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

export const fieldCva = defineCvaConfig({
  variants: {
    orientation: {
      vertical: "flex-col *:w-full [&>.sr-only]:w-auto",
      horizontal: "flex-row items-center has-[>[data-slot=field-content]]:items-start *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
      responsive: "flex-col *:w-full @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:*:data-[slot=field-label]:flex-auto [&>.sr-only]:w-auto @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px",
    },
  },
  defaultVariants: { orientation: "vertical" },
})

export const fieldVariants = cva("group/field flex w-full gap-2 data-[invalid]:text-destructive", fieldCva)

/** Shared with radio choice cards, which apply it to the item root. */
export const fieldLabelClass = "group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled]/field:opacity-50 has-data-[state=checked]:border-primary/30 has-data-[state=checked]:bg-primary/5 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-muted/50 has-[>[data-slot=field]]:has-[:focus-visible]:border-ring has-[>[data-slot=field]]:has-[:focus-visible]:ring-3 has-[>[data-slot=field]]:has-[:focus-visible]:ring-ring/50 *:data-[slot=field]:p-2.5 dark:has-data-[state=checked]:border-primary/20 dark:has-data-[state=checked]:bg-primary/10 has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col"

export type FieldSetProps = ComponentProps<typeof ark.fieldset>

export function FieldSet(props: FieldSetProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.fieldset
      data-slot="field-set"
      class={cm("flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3", lprops.class)}
      {...rprops}
    />
  )
}

export type FieldLegendProps = ComponentProps<typeof ark.legend> & {
  variant?: "legend" | "label"
}

export function FieldLegend(props: FieldLegendProps) {
  const [lprops, rprops] = splitProps(props, ["class", "variant"])

  return (
    <ark.legend
      data-slot="field-legend"
      data-variant={lprops.variant ?? "legend"}
      class={cm("mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base", lprops.class)}
      {...rprops}
    />
  )
}

export type FieldGroupProps = ComponentProps<typeof ark.div>

export function FieldGroup(props: FieldGroupProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="field-group"
      class={cm("group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4", lprops.class)}
      {...rprops}
    />
  )
}

export type FieldProps = FieldPrimitive.RootProps &
  VariantProps<typeof fieldVariants>

export function Field(props: FieldProps) {
  const [lprops, rprops] = splitProps(props, ["class", "orientation"])

  return (
    <FieldPrimitive.Root
      data-slot="field"
      data-orientation={lprops.orientation ?? "vertical"}
      class={cm(
        fieldVariants({ orientation: lprops.orientation }),
        lprops.class
      )}
      {...rprops}
    />
  )
}

export type FieldContentProps = ComponentProps<typeof ark.div>

export function FieldContent(props: FieldContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="field-content"
      class={cm("group/field-content flex flex-1 flex-col gap-0.5 leading-snug", lprops.class)}
      {...rprops}
    />
  )
}

export type FieldLabelProps = FieldPrimitive.LabelProps

export function FieldLabel(props: FieldLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      class={cm(fieldLabelClass, lprops.class)}
      {...rprops}
    />
  )
}

export type FieldTitleProps = ComponentProps<typeof ark.div>

export function FieldTitle(props: FieldTitleProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.div
      data-slot="field-label"
      class={cm("flex w-fit items-center gap-2 text-sm font-medium group-data-[disabled]/field:opacity-50", lprops.class)}
      {...rprops}
    />
  )
}

export type FieldDescriptionProps = FieldPrimitive.HelperTextProps

export function FieldDescription(props: FieldDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <FieldPrimitive.HelperText
      asChild={(helperProps) => (
        <p
          {...helperProps()}
          class={cm("text-left text-sm leading-normal font-normal text-muted-fg group-has-data-[orientation=horizontal]/field:text-balance [[data-variant=legend]+&]:-mt-1.5 last:mt-0 nth-last-2:-mt-1 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", lprops.class)}
          {...rprops}
        />
      )}
    />
  )
}

export type FieldSeparatorProps = ComponentProps<typeof ark.div> & {
  children?: JSX.Element
}

export function FieldSeparator(props: FieldSeparatorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children"])

  return (
    <ark.div
      data-slot="field-separator"
      data-content={lprops.children ? "true" : "false"}
      class={cm("relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2", lprops.class)}
      {...rprops}
    >
      <Separator class="absolute inset-0 top-1/2" />
      <Show when={lprops.children}>
        {(children) => (
          <span
            data-slot="field-separator-content"
            class="relative mx-auto block w-fit bg-bg px-2 text-muted-fg"
          >
            {children()}
          </span>
        )}
      </Show>
    </ark.div>
  )
}

export type FieldErrorProps = FieldPrimitive.ErrorTextProps & {
  errors?: Array<{ message?: string } | undefined>
}

export function FieldError(props: FieldErrorProps) {
  const [lprops, rprops] = splitProps(props, ["class", "children", "errors"])

  const content = createMemo(() => {
    if (lprops.children) {
      return lprops.children
    }

    const errors = lprops.errors ?? []

    if (!errors.length) {
      return undefined
    }

    const uniqueErrors = [
      ...new Map(errors.map((error) => [error?.message, error])).values(),
    ]

    if (uniqueErrors.length === 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul class="ml-4 flex list-disc flex-col gap-1">
        <For each={uniqueErrors}>
          {(error) => (error?.message ? <li>{error.message}</li> : null)}
        </For>
      </ul>
    )
  })

  return (
    <Show when={content()}>
      <FieldPrimitive.ErrorText
        {...rprops}
        asChild={(errorProps) => (
          <ark.div
            {...errorProps()}
            role="alert"
            class={cm("text-sm font-normal text-destructive", lprops.class)}
          >
            {content()}
          </ark.div>
        )}
      />
    </Show>
  )
}
