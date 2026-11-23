import { createSignal, createUniqueId, For, Show } from "solid-js"
import { Button } from "#/components/ui/button"
import {
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoiceDescription,
  QuestionnaireChoices,
  QuestionnaireDescription,
  QuestionnaireError,
  QuestionnaireInput,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireProgress,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
} from "#/components/ui/questionnaire"
import {
  type QuestionnaireChoiceDefinition,
  type QuestionnaireItemDefinition,
} from "#/lib/questionnaire"

type ShowcaseChoice = QuestionnaireChoiceDefinition & {
  description?: string
  label: string
}

type ShowcaseItem = Omit<QuestionnaireItemDefinition, "choices"> & {
  choices?: ShowcaseChoice[]
  description?: string
  input?: {
    label: string
    placeholder?: string
  }
  multiple?: boolean
  prompt: string
}

const items: ShowcaseItem[] = [
  {
    name: "prototype",
    required: true,
    prompt: "What should the agent build next?",
    description: "Choose a direction or describe another task.",
    choices: [
      {
        value: "timeline",
        label: "Tool call timeline",
        description: "Show what the agent ran and what came back.",
      },
      {
        value: "approvals",
        label: "Approval checkpoints",
        description: "Ask before sensitive or destructive actions.",
      },
      {
        value: "handoffs",
        label: "Sub-agent handoffs",
        description: "Make delegated work and results easier to follow.",
      },
    ],
    input: {
      label: "Another answer",
      placeholder: "Describe another direction",
    },
  },
  {
    name: "updates",
    required: true,
    multiple: true,
    prompt: "What should updates include?",
    description: "Select every signal the summary should report.",
    choices: [
      { value: "decisions", label: "Decisions" },
      { value: "risks", label: "Risks" },
      { value: "verification", label: "Verification" },
    ],
  },
  {
    name: "notes",
    required: false,
    prompt: "Anything else?",
    description: "Add optional context for the next run.",
    input: {
      label: "Additional notes",
      placeholder: "Anything the agent should know",
    },
  },
]

export default function QuestionnaireShowcase() {
  const formId = createUniqueId()
  const [answers, setAnswers] = createSignal<[string, string][]>([])
  let form: HTMLFormElement | undefined

  function handleReset() {
    setAnswers([])
    form?.reset()
  }

  function handleSubmit(
    event: SubmitEvent & {
      currentTarget: HTMLFormElement
      target: Element
    },
  ) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const nextAnswers: [string, string][] = []

    formData.forEach((value, key) => {
      nextAnswers.push([key, String(value)])
    })

    setAnswers(nextAnswers)
  }

  return (
    <div class="flex w-full max-w-xl flex-col gap-6">
      <Questionnaire
        id={formId}
        ref={(element: HTMLFormElement) => {
          form = element
        }}
        items={items}
        shortcuts="letters"
        onSubmit={handleSubmit}
      >
        <QuestionnaireProgress />
        <For each={items}>
          {(item) => (
            <QuestionnaireItem
              name={item.name}
              required={item.required}
              multiple={item.multiple}
            >
              <QuestionnaireTitle>{item.prompt}</QuestionnaireTitle>
              <Show when={item.description}>
                <QuestionnaireDescription>
                  {item.description}
                </QuestionnaireDescription>
              </Show>
              <QuestionnaireChoices>
                <For each={item.choices}>
                  {(choice) => (
                    <QuestionnaireChoice value={choice.value}>
                      {choice.label}
                      <Show when={choice.description}>
                        <QuestionnaireChoiceDescription>
                          {choice.description}
                        </QuestionnaireChoiceDescription>
                      </Show>
                    </QuestionnaireChoice>
                  )}
                </For>
                <Show when={item.input}>
                  {(input) => (
                    <QuestionnaireInput
                      aria-label={input().label}
                      placeholder={input().placeholder}
                    />
                  )}
                </Show>
              </QuestionnaireChoices>
              <QuestionnaireError />
            </QuestionnaireItem>
          )}
        </For>
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <Button
          type="reset"
          form={formId}
          scheme="outline"
          size="sm"
          onClick={handleReset}
        >
          Reset answers
        </Button>
        <p class="text-xs text-muted-fg">
          Use a letter to pick a choice, or Command/Ctrl+Enter to continue.
        </p>
      </div>

      <Show when={answers().length > 0}>
        <section class="flex flex-col gap-2 rounded-lg border border-border p-4">
          <h2 class="text-sm font-medium">Submitted answers</h2>
          <ul class="flex flex-col gap-1 text-sm">
            <For each={answers()}>
              {([name, value]) => (
                <li>
                  <span class="font-mono text-muted-fg">{name}</span>: {value}
                </li>
              )}
            </For>
          </ul>
        </section>
      </Show>
    </div>
  )
}
