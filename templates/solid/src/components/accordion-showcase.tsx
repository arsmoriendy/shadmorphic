import { Index } from "solid-js"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "#/components/ui/accordion"

const items = [
  {
    value: "item-1",
    title: "Is it accessible?",
    content: "Yes. It adheres to the WAI-ARIA design pattern.",
  },
  {
    value: "item-2",
    title: "Is it styled?",
    content:
      "Yes. It comes with default styles that match the other components.",
  },
  {
    value: "item-3",
    title: "Is it animated?",
    content:
      "Yes. It's animated by default, but you can disable it if you prefer.",
  },
]

export default function AccordionShowcase() {
  return (
    <div class="flex flex-col gap-6">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Basic</h2>
        <Accordion defaultValue={["item-1"]}>
          <Index each={items}>
            {(item) => (
              <AccordionItem value={item().value}>
                <AccordionTrigger>{item().title}</AccordionTrigger>
                <AccordionContent>{item().content}</AccordionContent>
              </AccordionItem>
            )}
          </Index>
        </Accordion>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Multiple</h2>
        <Accordion multiple defaultValue={["item-1", "item-2"]}>
          <Index each={items}>
            {(item) => (
              <AccordionItem value={item().value}>
                <AccordionTrigger>{item().title}</AccordionTrigger>
                <AccordionContent>{item().content}</AccordionContent>
              </AccordionItem>
            )}
          </Index>
        </Accordion>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Disabled</h2>
        <Accordion defaultValue={["item-1"]}>
          <Index each={items}>
            {(item, index) => (
              <AccordionItem value={item().value} disabled={index === 1}>
                <AccordionTrigger>{item().title}</AccordionTrigger>
                <AccordionContent>{item().content}</AccordionContent>
              </AccordionItem>
            )}
          </Index>
        </Accordion>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Rich content</h2>
        <Accordion defaultValue={["item-1"]}>
          <AccordionItem value="item-1">
            <AccordionTrigger>What is shadmorphic?</AccordionTrigger>
            <AccordionContent>
              <p>
                shadmorphic is a showcase for a shadcn/ui v4.23.0 "nova" port
                built on <a href="https://ark-ui.com">Ark UI</a>.
              </p>
              <p>
                It uses <a href="https://solidjs.com">SolidJS</a> and Tailwind
                CSS.
              </p>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>How does the accordion work?</AccordionTrigger>
            <AccordionContent>
              <p>
                The accordion composes Ark UI's root, item, trigger, indicator,
                and content primitives.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  )
}
