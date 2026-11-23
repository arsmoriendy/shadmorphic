import { DatePicker, useDatePickerContext } from "@ark-ui/solid"
import { createMemo, For, Index, Show, splitProps } from "solid-js"
import {
  buttonVariants,
  type ButtonVariants,
} from "#/components/ui/button"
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
    Array.from({ length: rprops.numOfMonths ?? 1 }, (_, index) => index),
  )

  return (
    <DatePicker.Root
      data-slot="calendar"
      class={cm(
        "<< cm_calendar_root_cva >>",
        lprops.showOutsideDays === false
          ? "<< cm_calendar_hidden_cva >>"
          : undefined,
        lprops.class,
      )}
      {...rprops}
      inline={rprops.inline ?? true}
    >
      <DatePicker.View view="day" class="<< cm_calendar_view_cva >>">
        <CalendarControl
          buttonVariant={lprops.buttonVariant}
          captionLayout={lprops.captionLayout ?? "label"}
        />
        <div class="<< cm_calendar_months_cva >>">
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
    <DatePicker.ViewControl class="<< cm_calendar_nav_cva >>">
      <DatePicker.PrevTrigger
        class={cm(
          buttonVariants({ scheme: props.buttonVariant ?? "ghost" }),
          "<< cm_calendar_nav_button_cva >>",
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
          "<< cm_calendar_nav_button_cva >>",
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
    <div class="<< cm_calendar_caption_cva >>">
      <span class="<< cm_calendar_caption_label_cva >>">{label()}</span>
    </div>
  )
}

function CalendarDropdowns() {
  const datePicker = useDatePickerContext()

  return (
    <div class="<< cm_calendar_dropdowns_cva >>">
      <div class="<< cm_calendar_dropdown_root_cva >>">
        <span class="<< cm_calendar_dropdown_label_cva >>">
          {datePicker().format(datePicker().visibleRange.start, {
            month: "short",
          })}
          <ChevronDownIcon />
        </span>
        <DatePicker.MonthSelect
          value={String(datePicker().visibleRange.start.month)}
          class="<< cm_calendar_dropdown_cva >>"
        />
      </div>
      <div class="<< cm_calendar_dropdown_root_cva >>">
        <span class="<< cm_calendar_dropdown_label_cva >>">
          {datePicker().format(datePicker().visibleRange.start, {
            year: "numeric",
          })}
          <ChevronDownIcon />
        </span>
        <DatePicker.YearSelect
          value={String(datePicker().visibleRange.start.year)}
          class="<< cm_calendar_dropdown_cva >>"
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
    datePicker().getOffset({ months: props.monthIndex }),
  )

  return (
    <div class="<< cm_calendar_month_cva >>">
      <DatePicker.Table class="<< cm_calendar_table_cva >>">
        <DatePicker.TableHead>
          <DatePicker.TableRow>
            <Index each={datePicker().weekDays}>
              {(weekDay) => (
                <DatePicker.TableHeader
                  class="<< cm_calendar_weekday_header_cva >>"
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
              <DatePicker.TableRow class="<< cm_calendar_week_cva >>">
                <Index each={week()}>
                  {(day) => (
                    <DatePicker.TableCell
                      value={day()}
                      visibleRange={offset().visibleRange}
                      class={cm(
                        "<< cm_calendar_day_cell_cva >>",
                        "<< cm_calendar_range_start_cva >>",
                        "<< cm_calendar_range_middle_cva >>",
                        "<< cm_calendar_range_end_cva >>",
                        "<< cm_calendar_today_cva >>",
                        "<< cm_calendar_outside_cva >>",
                        "<< cm_calendar_disabled_cva >>",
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
        "<< cm_calendar_day_button_cva >>",
        lprops.class,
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
      class="<< cm_calendar_chevron_left_cva >>"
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
      class="<< cm_calendar_chevron_right_cva >>"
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
