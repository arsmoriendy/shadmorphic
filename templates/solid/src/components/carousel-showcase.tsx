"use client"

import { For, Show } from "solid-js"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  useCarousel,
  type CarouselItemProps,
  type CarouselProps,
} from "#/components/ui/carousel"

const slides = [1, 2, 3, 4, 5, 6]

const slideClass =
  "flex aspect-square items-center justify-center rounded-lg border border-border bg-muted text-2xl font-semibold"

const verticalSlideClass =
  "flex h-full items-center justify-center rounded-lg border border-border bg-muted text-2xl font-semibold"

type DemoCarouselProps = {
  orientation?: CarouselProps["orientation"]
  loop?: boolean
  slidesPerPage?: number
  snapAlign?: CarouselItemProps["snapAlign"]
  contentClass?: string
  itemClass?: string
  rootClass?: string
  showPage?: boolean
}

function DemoCarousel(props: DemoCarouselProps) {
  return (
    <Carousel
      slideCount={slides.length}
      orientation={props.orientation}
      loop={props.loop}
      slidesPerPage={props.slidesPerPage}
      class={props.rootClass ?? "mx-auto w-full max-w-xs"}
    >
      <CarouselContent class={props.contentClass}>
        <For each={slides}>
          {(slide, index) => (
            <CarouselItem index={index()} snapAlign={props.snapAlign}>
              <div class={props.itemClass ?? slideClass}>{slide}</div>
            </CarouselItem>
          )}
        </For>
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
      <Show when={props.showPage}>
        <CarouselPageIndicator />
      </Show>
    </Carousel>
  )
}

function CarouselPageIndicator() {
  const carousel = useCarousel()

  return (
    <p class="mt-2 text-center text-sm text-muted-fg">
      Page {carousel().page + 1} of {carousel().pageSnapPoints.length}
    </p>
  )
}

export default function CarouselShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Horizontal</h2>
        <div class="px-12">
          <DemoCarousel />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Vertical</h2>
        <div class="px-12 py-12">
          <DemoCarousel
            orientation="vertical"
            contentClass="h-64"
            itemClass={verticalSlideClass}
          />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Loop and align</h2>
        <div class="px-12">
          <DemoCarousel loop snapAlign="center" showPage />
        </div>
      </section>

      <section class="flex flex-col gap-2">
        <h2 class="text-sm font-medium">Multiple slides per page</h2>
        <div class="flex flex-col gap-12 px-12">
          <DemoCarousel
            slidesPerPage={2}
            rootClass="mx-auto w-full max-w-md"
          />
          <DemoCarousel
            slidesPerPage={3}
            rootClass="mx-auto w-full max-w-lg"
          />
        </div>
      </section>
    </div>
  )
}
