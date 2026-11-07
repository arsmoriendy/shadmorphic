import "./app.css"
import ButtonShowcase from "#/components/button-showcase"

export default function App() {
  return (
    <main>
      <div class="p-2">
        <ButtonShowcase />
      </div>
      <div class="dark bg-bg p-2 text-fg">
        <ButtonShowcase />
      </div>
    </main>
  )
}
