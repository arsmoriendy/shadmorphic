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

export const fieldSetVariants = cva("<< cm_field_set_cva >>")

export const fieldLegendVariants = cva("<< cm_field_legend_cva >>")

export const fieldGroupVariants = cva("<< cm_field_group_cva >>")

export const fieldCva = defineCvaConfig({
  variants: {
    orientation: {
      vertical: "<< cm_vertical_field_cva >>",
      horizontal: "<< cm_horizontal_field_cva >>",
      responsive: "<< cm_responsive_field_cva >>",
    },
  },
  defaultVariants: { orientation: "vertical" },
})

export const fieldVariants = cva("<< cm_field_cva >>", fieldCva)

export const fieldContentVariants = cva("<< cm_field_content_cva >>")

export const fieldLabelVariants = cva("<< cm_field_label_cva >>")

export const fieldTitleVariants = cva("<< cm_field_title_cva >>")

export const fieldDescriptionVariants = cva("<< cm_field_description_cva >>")

export const fieldSeparatorVariants = cva("<< cm_field_separator_cva >>")

export const fieldSeparatorLineVariants = cva(
  "<< cm_field_separator_line_cva >>"
)

export const fieldSeparatorContentVariants = cva(
  "<< cm_field_separator_content_cva >>"
)

export const fieldErrorVariants = cva("<< cm_field_error_cva >>")

export const fieldErrorListVariants = cva("<< cm_field_error_list_cva >>")

export type FieldSetProps = ComponentProps<typeof ark.fieldset>

export function FieldSet(props: FieldSetProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ark.fieldset
      data-slot="field-set"
      class={cm(fieldSetVariants(), lprops.class)}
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
      class={cm(fieldLegendVariants(), lprops.class)}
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
      class={cm(fieldGroupVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type FieldProps = ComponentProps<typeof FieldPrimitive.Root> &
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
      class={cm(fieldContentVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type FieldLabelProps = ComponentProps<typeof FieldPrimitive.Label>

export function FieldLabel(props: FieldLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <FieldPrimitive.Label
      data-slot="field-label"
      class={cm(fieldLabelVariants(), lprops.class)}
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
      class={cm(fieldTitleVariants(), lprops.class)}
      {...rprops}
    />
  )
}

export type FieldDescriptionProps = ComponentProps<
  typeof FieldPrimitive.HelperText
>

export function FieldDescription(props: FieldDescriptionProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <FieldPrimitive.HelperText
      asChild={(helperProps) => (
        <p
          {...helperProps()}
          data-slot="field-description"
          class={cm(fieldDescriptionVariants(), lprops.class)}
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
      class={cm(fieldSeparatorVariants(), lprops.class)}
      {...rprops}
    >
      <Separator class={fieldSeparatorLineVariants()} />
      <Show when={lprops.children}>
        {(children) => (
          <span
            data-slot="field-separator-content"
            class={fieldSeparatorContentVariants()}
          >
            {children()}
          </span>
        )}
      </Show>
    </ark.div>
  )
}

export type FieldErrorProps = Omit<
  ComponentProps<typeof FieldPrimitive.ErrorText>,
  "children"
> & {
  children?: JSX.Element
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
      <ul class={fieldErrorListVariants()}>
        <For each={uniqueErrors}>
          {(error) =>
            error?.message ? <li>{error.message}</li> : null
          }
        </For>
      </ul>
    )
  })

  return (
    <Show when={content()}>
      <FieldPrimitive.ErrorText
        asChild={(errorProps) => (
          <ark.div
            {...errorProps()}
            role="alert"
            data-slot="field-error"
            class={cm(fieldErrorVariants(), lprops.class)}
            {...rprops}
          >
            {content()}
          </ark.div>
        )}
      />
    </Show>
  )
}

export type FieldContextProps = ComponentProps<typeof FieldPrimitive.Context>

export const FieldContext = FieldPrimitive.Context
