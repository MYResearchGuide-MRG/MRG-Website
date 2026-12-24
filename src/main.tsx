import { StrictMode } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"

const root = createRoot(document.getElementById("root")!)
const app = (
  <StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </StrictMode>
)

// Commit the full hero before the entry module releases the first paint.
if (document.documentElement.hasAttribute("data-from-mrg")) {
  flushSync(() => root.render(app))
} else {
  root.render(app)
}
