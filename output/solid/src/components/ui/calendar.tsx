import { DatePicker, useDatePickerContext } from "@ark-ui/solid"
import { createMemo, For, Index, Show, splitProps } from "solid-js"
import { buttonVariants, type ButtonVariants } from "#/components/ui/button"
import { cm } from "#/utils/cm"

export type CalendarProps = Omit<DatePicker.RootProps, "children"> & {
  /** Maps to `<Button scheme>` for the prev/next triggers. Defaults to `"ghost"`. */
  buttonVariant?: ButtonVariants["scheme"]
  /** Shows days from the previous and next month. Defaults to `true`. */
  showOutsideDays?: boolean
  /** Renders the caption as a label or as month/year selects. */
  captionLayout?: "label" | "dropdown"
}

export function Calendar(props: CalendarProps) {
  const [lprops, rprops] = splitProps(props, [
    "buttonVariant",
    "captionLayout",
    "class",
    "showOutsideDays",
  ])
  const monthIndexes = createMemo(() =>
    Array.from({ length: rprops.numOfMonths ?? 1 }, (_, index) => index)
  )

  return (
    <DatePicker.Root
      data-slot="calendar"
      class={cm(
        "group/calendar w-fit bg-bg p-2 [--cell-radius:var(--radius-md)] [--cell-size:--spacing(7)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        lprops.showOutsideDays === false
          ? "[&_[data-outside-range]]:invisible"
          : undefined,
        lprops.class
      )}
      {...rprops}
      inline={rprops.inline ?? true}
    >
      <DatePicker.View view="day" class="flex flex-col gap-4">
        <CalendarControl
          buttonVariant={lprops.buttonVariant}
          captionLayout={lprops.captionLayout ?? "label"}
        />
        <div class="relative flex flex-col gap-4 md:flex-row">
          <For each={monthIndexes()}>
            {(monthIndex) => <CalendarMonth monthIndex={monthIndex} />}
          </For>
        </div>
      </DatePicker.View>
    </DatePicker.Root>
  )
}

type CalendarControlProps = {
  buttonVariant?: ButtonVariants["scheme"]
  captionLayout: "label" | "dropdown"
}

function CalendarControl(props: CalendarControlProps) {
  return (
    <DatePicker.ViewControl class="relative flex h-(--cell-size) w-full items-center justify-center gap-1">
      <DatePicker.PrevTrigger
        class={cm(
          buttonVariants({ scheme: props.buttonVariant ?? "ghost" }),
          "absolute top-0 size-(--cell-size) p-0 select-none first:left-0 last:right-0"
        )}
      >
        <ChevronLeftIcon />
      </DatePicker.PrevTrigger>
      <Show
        when={props.captionLayout === "dropdown"}
        fallback={<CalendarCaption />}
      >
        <CalendarDropdowns />
      </Show>
      <DatePicker.NextTrigger
        class={cm(
          buttonVariants({ scheme: props.buttonVariant ?? "ghost" }),
          "absolute top-0 size-(--cell-size) p-0 select-none first:left-0 last:right-0"
        )}
      >
        <ChevronRightIcon />
      </DatePicker.NextTrigger>
    </DatePicker.ViewControl>
  )
}

function CalendarCaption() {
  const datePicker = useDatePickerContext()
  const label = () => {
    const api = datePicker()
    const { start, end } = api.visibleRangeText
    return api.numOfMonths > 1 ? `${start} – ${end}` : start
  }

  return (
    <div class="flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)">
      <span class="text-sm font-medium select-none">{label()}</span>
    </div>
  )
}

function CalendarDropdowns() {
  const datePicker = useDatePickerContext()

  return (
    <div class="flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium">
      <div class="relative rounded-(--cell-radius)">
        <span class="flex items-center gap-1 rounded-(--cell-radius) text-sm select-none [&>svg]:size-3.5 [&>svg]:text-muted-fg">
          {datePicker().format(datePicker().visibleRange.start, {
            month: "short",
          })}
          <ChevronDownIcon />
        </span>
        <DatePicker.MonthSelect
          value={String(datePicker().visibleRange.start.month)}
          class="absolute inset-0 bg-popover opacity-0"
        />
      </div>
      <div class="relative rounded-(--cell-radius)">
        <span class="flex items-center gap-1 rounded-(--cell-radius) text-sm select-none [&>svg]:size-3.5 [&>svg]:text-muted-fg">
          {datePicker().format(datePicker().visibleRange.start, {
            year: "numeric",
          })}
          <ChevronDownIcon />
        </span>
        <DatePicker.YearSelect
          value={String(datePicker().visibleRange.start.year)}
          class="absolute inset-0 bg-popover opacity-0"
        />
      </div>
    </div>
  )
}

type CalendarMonthProps = {
  monthIndex: number
}

function CalendarMonth(props: CalendarMonthProps) {
  const datePicker = useDatePickerContext()
  const offset = createMemo(() =>
    datePicker().getOffset({ months: props.monthIndex })
  )

  return (
    <div class="flex w-full flex-col gap-4">
      <DatePicker.Table class="w-full border-separate border-spacing-y-2">
        <DatePicker.TableHead>
          <DatePicker.TableRow>
            <Index each={datePicker().weekDays}>
              {(weekDay) => (
                <DatePicker.TableHeader
                  class="h-(--cell-size) text-center align-middle text-[0.8rem] font-normal text-muted-fg select-none"
                >
                  {weekDay().short}
                </DatePicker.TableHeader>
              )}
            </Index>
          </DatePicker.TableRow>
        </DatePicker.TableHead>
        <DatePicker.TableBody>
          <Index each={offset().weeks}>
            {(week) => (
              <DatePicker.TableRow class="w-full">
                <Index each={week()}>
                  {(day) => (
                    <DatePicker.TableCell
                      value={day()}
                      visibleRange={offset().visibleRange}
                      class={cm(
                        "group/day relative h-full w-full rounded-(--cell-radius) p-0 text-center select-none [&:first-child_[data-in-range]]:rounded-l-(--cell-radius) [&:last-child_[data-in-range]]:rounded-r-(--cell-radius)",
                        "has-data-[range-start]:relative has-data-[range-start]:bg-muted has-data-[range-start]:rounded-l-(--cell-radius)",
                        "has-data-[in-range]:rounded-none",
                        "has-data-[range-end]:relative has-data-[range-end]:bg-muted has-data-[range-end]:rounded-r-(--cell-radius)",
                        "has-data-[today]:rounded-(--cell-radius) has-data-[today]:bg-muted has-data-[today]:has-data-[selected]:rounded-none",
                        "has-data-[outside-range]:text-muted-fg",
                        "[&:has([data-disabled]:not([data-outside-range]))]:text-muted-fg [&:has([data-disabled]:not([data-outside-range]))]:opacity-50"
                      )}
                    >
                      <CalendarDayButton>{day().day}</CalendarDayButton>
                    </DatePicker.TableCell>
                  )}
                </Index>
              </DatePicker.TableRow>
            )}
          </Index>
        </DatePicker.TableBody>
      </DatePicker.Table>
    </div>
  )
}

export type CalendarDayButtonProps = DatePicker.TableCellTriggerProps

export function CalendarDayButton(props: CalendarDayButtonProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <DatePicker.TableCellTrigger
      class={cm(
        buttonVariants({ scheme: "ghost", size: "icon" }),
        "relative isolate z-10 flex aspect-square size-auto w-full min-w-(--cell-size) flex-col gap-1 border-0 font-normal leading-none outline-none focus-visible:relative focus-visible:z-10 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 data-[selected]:bg-primary data-[selected]:text-primary-fg data-[range-start]:rounded-(--cell-radius) data-[range-start]:rounded-l-(--cell-radius) data-[range-start]:bg-primary data-[range-start]:text-primary-fg data-[range-end]:rounded-(--cell-radius) data-[range-end]:rounded-r-(--cell-radius) data-[range-end]:bg-primary data-[range-end]:text-primary-fg [&[data-in-range]:not([data-range-start]):not([data-range-end])]:rounded-none [&[data-in-range]:not([data-range-start]):not([data-range-end])]:bg-muted [&[data-in-range]:not([data-range-start]):not([data-range-end])]:text-fg dark:hover:text-fg [&>span]:text-xs [&>span]:opacity-70",
        lprops.class
      )}
      {...rprops}
    />
  )
}

function ChevronLeftIcon() {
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
      class="size-4 rtl:rotate-180"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  )
}

function ChevronRightIcon() {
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
      class="size-4 rtl:rotate-180"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}

function ChevronDownIcon() {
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
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}
