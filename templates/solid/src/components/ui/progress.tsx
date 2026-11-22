import { Progress as ProgressPrimitive } from "@ark-ui/solid"
import { splitProps } from "solid-js"
import { cm } from "#/utils/cm"

export type ProgressProps = ProgressPrimitive.RootProps

export function Progress(props: ProgressProps) {
  const [lprops, rprops] = splitProps(props, ["children", "class"])

  return (
    <ProgressPrimitive.Root
      class={cm("<< cm_progress_cva >>", lprops.class)}
      {...rprops}
    >
      {lprops.children}
      <ProgressTrack>
        <ProgressIndicator />
      </ProgressTrack>
    </ProgressPrimitive.Root>
  )
}

export type ProgressTrackProps = ProgressPrimitive.TrackProps

export function ProgressTrack(props: ProgressTrackProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ProgressPrimitive.Track
      class={cm("<< cm_progress_track_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ProgressIndicatorProps = ProgressPrimitive.RangeProps

export function ProgressIndicator(props: ProgressIndicatorProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ProgressPrimitive.Range
      class={cm("<< cm_progress_indicator_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ProgressLabelProps = ProgressPrimitive.LabelProps

export function ProgressLabel(props: ProgressLabelProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ProgressPrimitive.Label
      class={cm("<< cm_progress_label_cva >>", lprops.class)}
      {...rprops}
    />
  )
}

export type ProgressValueProps = ProgressPrimitive.ValueTextProps

export function ProgressValue(props: ProgressValueProps) {
  const [lprops, rprops] = splitProps(props, ["class"])

  return (
    <ProgressPrimitive.ValueText
      class={cm("<< cm_progress_value_cva >>", lprops.class)}
      {...rprops}
    />
  )
}
