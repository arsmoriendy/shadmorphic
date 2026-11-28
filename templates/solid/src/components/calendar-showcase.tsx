import { type DateValue, parseDate } from "@ark-ui/solid"
import { createSignal } from "solid-js"
import { Calendar } from "#/components/ui/calendar"

function formatValues(values: DateValue[]) {
  if (values.length === 0) return "No date selected"
  return values.map((value) => value.toString()).join(", ")
}

export default function CalendarShowcase() {
  const [single, setSingle] = createSignal<DateValue[]>([])
  const [range, setRange] = createSignal<DateValue[]>([
    parseDate("2026-11-10"),
    parseDate("2026-11-18"),
  ])
  const [todayRange, setTodayRange] = createSignal<DateValue[]>([
    parseDate("2026-11-24"),
    parseDate("2026-12-02"),
  ])
  const [multiple, setMultiple] = createSignal<DateValue[]>([
    parseDate("2026-11-04"),
    parseDate("2026-11-11"),
  ])
  const [dropdown, setDropdown] = createSignal<DateValue[]>([])
  const [outsideDays, setOutsideDays] = createSignal<DateValue[]>([])
  const [twoMonths, setTwoMonths] = createSignal<DateValue[]>([
    parseDate("2026-11-12"),
    parseDate("2026-12-08"),
  ])

  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Single selection</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            value={single()}
            onValueChange={(details) => setSingle(details.value)}
          />
          <p class="text-sm text-muted-fg">{formatValues(single())}</p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Range selection</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            selectionMode="range"
            value={range()}
            onValueChange={(details) => setRange(details.value)}
          />
          <p class="text-sm text-muted-fg">{formatValues(range())}</p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">RTL</h2>
        <div class="flex flex-col gap-2">
          <Calendar dir="rtl" />
          <p class="text-sm text-muted-fg">
            The previous/next chevrons should both mirror in RTL.
          </p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Range including today</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            selectionMode="range"
            value={todayRange()}
            onValueChange={(details) => setTodayRange(details.value)}
          />
          <p class="text-sm text-muted-fg">
            Today sits inside the range and should not keep its own rounded
            background.
          </p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Multiple selection</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            selectionMode="multiple"
            value={multiple()}
            onValueChange={(details) => setMultiple(details.value)}
          />
          <p class="text-sm text-muted-fg">{formatValues(multiple())}</p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Dropdown caption</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            captionLayout="dropdown"
            value={dropdown()}
            onValueChange={(details) => setDropdown(details.value)}
          />
          <p class="text-sm text-muted-fg">{formatValues(dropdown())}</p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Outside days disabled</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            showOutsideDays={false}
            value={outsideDays()}
            onValueChange={(details) => setOutsideDays(details.value)}
          />
          <p class="text-sm text-muted-fg">{formatValues(outsideDays())}</p>
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Two months</h2>
        <div class="flex flex-col gap-2">
          <Calendar
            selectionMode="range"
            numOfMonths={2}
            value={twoMonths()}
            onValueChange={(details) => setTwoMonths(details.value)}
          />
          <p class="text-sm text-muted-fg">{formatValues(twoMonths())}</p>
        </div>
      </section>
    </div>
  )
}
