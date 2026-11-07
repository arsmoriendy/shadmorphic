"use client"

import { CvaShowcase } from "#/components/cva-showcase"
import { Button, buttonCva } from "#/components/ui/button"

export default function ButtonShowcase() {
  return (
    <>
      <CvaShowcase
        config={buttonCva}
        component={(props) => <Button {...props}>Button</Button>}
      />
    </>
  )
}
