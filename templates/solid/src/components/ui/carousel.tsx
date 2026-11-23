import {
  Carousel as CarouselPrimitive,
  useCarouselContext,
} from "@ark-ui/solid"
import { cva } from "class-variance-authority"
import { Accessor, createContext, splitProps, useContext } from "solid-js"
import { Button, type ButtonProps } from "#/components/ui/button"
import { cm } from "#/utils/cm"
import { defineCvaConfig } from "#/utils/cva-types"

type CarouselOrientation = NonNullable<
  CarouselPrimitive.RootProps["orientation"]
>

const CarouselOrientationContext =
  createContext<Accessor<CarouselOrientation>>()

/** Reads the orientation of the enclosing `Carousel`, defaulting to horizontal. */
function useCarouselOrientation(): Accessor<CarouselOrientation> {
  const orientation = useContext(CarouselOrientationContext)

  return () => orientation?.() ?? "horizontal"
}

export type CarouselProps = CarouselPrimitive.RootProps

export function Carousel(props: CarouselProps) {
  const [lprops, rprops] = splitProps(props, [
    "class",
    "orientation",
    "spacing",
  ])
  const orientation = () => lprops.orientation ?? "horizontal"
  const spacing = () => lprops.spacing ?? "16px"

  return (
    <CarouselOrientationContext.Provider value={orientation}>
      <CarouselPrimitive.Root
        data-slot="carousel"
        orientation={orientation()}
        spacing={spacing()}
        class={cm("<< cm_carousel_root_cva >>", lprops.class)}
        {...rprops}
      />
    </CarouselOrientationContext.Provider>
  )
}

export type CarouselContentProps = CarouselPrimitive.ItemGroupProps

export function CarouselContent(props: CarouselContentProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CarouselPrimitive.ItemGroup
      data-slot="carousel-content"
      class={cm("<< cm_carousel_content_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type CarouselItemProps = CarouselPrimitive.ItemProps

export function CarouselItem(props: CarouselItemProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <CarouselPrimitive.Item
      data-slot="carousel-item"
      class={cm("<< cm_carousel_item_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export const carouselPreviousCva = defineCvaConfig({
  variants: {
    orientation: {
      horizontal: "<< cm_carousel_previous_horizontal_cva >>",
      vertical: "<< cm_carousel_previous_vertical_cva >>",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

export const carouselPreviousVariants = cva(
  "<< cm_carousel_trigger_cva >>",
  carouselPreviousCva
)

export type CarouselPreviousProps = Omit<
  ButtonProps,
  "asChild" | "children" | "disabled" | "onClick" | "type"
>

export function CarouselPrevious(props: CarouselPreviousProps) {
  const [lprops, rprops] = splitProps(props, ["class", "scheme", "size"])
  const orientation = useCarouselOrientation()

  return (
    <CarouselPrimitive.PrevTrigger
      {...rprops}
      asChild={(triggerProps) => (
        <Button
          {...triggerProps()}
          data-slot="carousel-previous"
          class={cm(
            carouselPreviousVariants({ orientation: orientation() }),
            lprops.class
          )}
          scheme={lprops.scheme ?? "outline"}
          size={lprops.size ?? "icon-sm"}
        >
          <ChevronLeftIcon />
          <span class="sr-only">Previous slide</span>
        </Button>
      )}
    />
  )
}

export const carouselNextCva = defineCvaConfig({
  variants: {
    orientation: {
      horizontal: "<< cm_carousel_next_horizontal_cva >>",
      vertical: "<< cm_carousel_next_vertical_cva >>",
    },
  },
  defaultVariants: { orientation: "horizontal" },
})

export const carouselNextVariants = cva(
  "<< cm_carousel_trigger_cva >>",
  carouselNextCva
)

export type CarouselNextProps = Omit<
  ButtonProps,
  "asChild" | "children" | "disabled" | "onClick" | "type"
>

export function CarouselNext(props: CarouselNextProps) {
  const [lprops, rprops] = splitProps(props, ["class", "scheme", "size"])
  const orientation = useCarouselOrientation()

  return (
    <CarouselPrimitive.NextTrigger
      {...rprops}
      asChild={(triggerProps) => (
        <Button
          {...triggerProps()}
          data-slot="carousel-next"
          class={cm(
            carouselNextVariants({ orientation: orientation() }),
            lprops.class
          )}
          scheme={lprops.scheme ?? "outline"}
          size={lprops.size ?? "icon-sm"}
        >
          <ChevronRightIcon />
          <span class="sr-only">Next slide</span>
        </Button>
      )}
    />
  )
}

export const useCarousel = useCarouselContext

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
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  )
}
