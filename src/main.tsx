import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/instrument-sans/wght.css"
import "@fontsource-variable/instrument-sans/wght-italic.css"
import "@fontsource-variable/inter"
import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
