import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/dm-sans/opsz.css"
import "@fontsource-variable/dm-sans/opsz-italic.css"
import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
