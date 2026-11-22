"use client"

import { createUniqueId } from "solid-js"
import { Button } from "#/components/ui/button"
import { Checkbox } from "#/components/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
  fieldLabelClass,
} from "#/components/ui/field"
import { Input } from "#/components/ui/input"
import { RadioGroup, RadioGroupItem } from "#/components/ui/radio-group"

type CardRadioProps = {
  value: string
  title: string
  description: string
}

/**
 * The radio item is the card label, so the card has one label and Ark keeps its
 * item markup valid. `fieldLabelClass` supplies the card chrome the `FieldLabel`
 * wrapper would otherwise provide.
 */
function CardRadio(props: CardRadioProps) {
  const labelId = createUniqueId()
  const descriptionId = createUniqueId()

  return (
    <RadioGroupItem.Root value={props.value} class={fieldLabelClass}>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldTitle id={labelId}>{props.title}</FieldTitle>
          <FieldDescription id={descriptionId}>
            {props.description}
          </FieldDescription>
        </FieldContent>
        <RadioGroupItem.Control>
          <RadioGroupItem.Indicator />
        </RadioGroupItem.Control>
        <RadioGroupItem.HiddenInput
          aria-labelledby={labelId}
          aria-describedby={descriptionId}
        />
      </Field>
    </RadioGroupItem.Root>
  )
}

export default function FieldShowcase() {
  return (
    <div class="flex flex-col gap-8">
      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Vertical</h2>
        <div class="w-full max-w-md">
          <Field id="field-email">
            <FieldLabel>Email</FieldLabel>
            <Input id="field-email" type="email" placeholder="me@example.com" />
            <FieldDescription>
              We only use this address for account notifications.
            </FieldDescription>
          </Field>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Horizontal</h2>
        <div class="flex w-full max-w-md flex-col gap-4">
          <Field id="field-terms" orientation="horizontal">
            <Checkbox ids={{ hiddenInput: "field-terms" }} />
            <FieldContent>
              <FieldLabel>Accept terms and conditions</FieldLabel>
              <FieldDescription>
                You agree to our terms of service and privacy policy.
              </FieldDescription>
            </FieldContent>
          </Field>
          <Field orientation="horizontal">
            <Checkbox aria-label="Product updates" />
            <FieldContent>
              <FieldTitle>Product updates</FieldTitle>
              <FieldDescription>
                Get an email whenever a new version ships.
              </FieldDescription>
            </FieldContent>
          </Field>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Responsive</h2>
        <FieldGroup>
          <Field id="field-name" orientation="responsive">
            <FieldLabel>Name</FieldLabel>
            <Input id="field-name" placeholder="Jane Doe" />
            <FieldDescription>
              Becomes horizontal once the group is wide enough.
            </FieldDescription>
          </Field>
          <Field id="field-company" orientation="responsive">
            <FieldLabel>Company</FieldLabel>
            <Input id="field-company" placeholder="Shadmorphic" />
          </Field>
        </FieldGroup>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Invalid</h2>
        <div class="flex w-full max-w-md flex-col gap-4">
          <Field id="field-username" invalid>
            <FieldLabel>Username</FieldLabel>
            <Input id="field-username" invalid value="shadmorphic" />
            <FieldError>That username is already taken.</FieldError>
          </Field>
          <Field id="field-password" invalid>
            <FieldLabel>Password</FieldLabel>
            <Input id="field-password" type="password" invalid />
            <FieldError
              errors={[
                { message: "Must be at least 8 characters." },
                { message: "Must contain a number." },
                { message: "Must contain a number." },
              ]}
            />
          </Field>
          <Field id="field-confirm" invalid>
            <FieldLabel>Confirm password</FieldLabel>
            <Input id="field-confirm" type="password" invalid />
            <FieldError errors={[{ message: "Passwords do not match." }]} />
          </Field>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Description</h2>
        <div class="w-full max-w-md">
          <Field id="field-plan">
            <FieldLabel>Plan</FieldLabel>
            <Input id="field-plan" value="Pro" />
            <FieldDescription>
              Your plan renews monthly. Manage it on the{" "}
              <a href="#">billing page</a>.
            </FieldDescription>
          </Field>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Separator</h2>
        <div class="flex w-full max-w-md flex-col gap-4">
          <Field id="field-sep-email">
            <FieldLabel>Email</FieldLabel>
            <Input id="field-sep-email" type="email" />
          </Field>
          <FieldSeparator>Or continue with</FieldSeparator>
          <Field id="field-sep-phone">
            <FieldLabel>Phone</FieldLabel>
            <Input id="field-sep-phone" type="tel" />
          </Field>
          <FieldSeparator />
          <Field id="field-sep-note">
            <FieldLabel>Note</FieldLabel>
            <Input id="field-sep-note" />
          </Field>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Field set</h2>
        <div class="flex w-full max-w-md flex-col gap-6">
          <FieldSet>
            <FieldLegend>Shipping address</FieldLegend>
            <p class="text-sm text-muted-fg">
              Used for delivery and order updates.
            </p>
            <FieldGroup>
              <Field id="field-street">
                <FieldLabel>Street</FieldLabel>
                <Input id="field-street" placeholder="123 Main St" />
              </Field>
              <Field id="field-city">
                <FieldLabel>City</FieldLabel>
                <Input id="field-city" placeholder="Springfield" />
              </Field>
            </FieldGroup>
          </FieldSet>

          <FieldSet>
            <FieldLegend variant="label">Notifications</FieldLegend>
            <FieldGroup>
              <Field orientation="horizontal">
                <Checkbox aria-label="Comments" />
                <FieldContent>
                  <FieldTitle>Comments</FieldTitle>
                  <FieldDescription>
                    Get notified when someone replies.
                  </FieldDescription>
                </FieldContent>
              </Field>
              <Field orientation="horizontal">
                <Checkbox aria-label="Mentions" />
                <FieldContent>
                  <FieldTitle>Mentions</FieldTitle>
                  <FieldDescription>
                    Get notified when you are mentioned.
                  </FieldDescription>
                </FieldContent>
              </Field>
            </FieldGroup>
          </FieldSet>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Content</h2>
        <div class="flex w-full max-w-md flex-col gap-4">
          <Field id="field-2fa" orientation="horizontal">
            <FieldContent>
              <FieldTitle>Two-factor authentication</FieldTitle>
              <FieldDescription>
                Add an extra layer of security to your account.
              </FieldDescription>
            </FieldContent>
            <Button scheme="outline" size="sm">
              Enable
            </Button>
          </Field>
          <Field id="field-branch" orientation="horizontal">
            <FieldContent>
              <FieldTitle>Default branch</FieldTitle>
              <FieldDescription>
                The branch deployments start from.
              </FieldDescription>
            </FieldContent>
            <Button scheme="outline" size="sm">
              Change
            </Button>
          </Field>
        </div>
      </section>

      <section class="flex flex-col gap-3">
        <h2 class="text-sm font-medium">Choice card</h2>
        <FieldGroup class="max-w-xs">
          <FieldSet>
            <FieldLegend variant="label">Compute Environment</FieldLegend>
            <p class="text-sm text-muted-fg">
              Select the compute environment for your cluster.
            </p>
            <RadioGroup defaultValue="kubernetes">
              <CardRadio
                value="kubernetes"
                title="Kubernetes"
                description="Run GPU workloads on a K8s cluster."
              />
              <CardRadio
                value="vm"
                title="Virtual Machine"
                description="Access a cluster to run GPU workloads."
              />
            </RadioGroup>
          </FieldSet>
        </FieldGroup>
      </section>
    </div>
  )
}
