import { useEffect } from "react"

/**
 * W1 (routing) — per-route document title + meta description.
 * The hook updates `document.title` and the `meta[name="description"]`
 * tag (creating it if absent, e.g. on a fresh document). Descriptions
 * are plain and factual, ≤155 chars; nothing here invents clients,
 * stats, prices, address, or hours.
 */
export function useDocumentMeta(title: string, description: string): void {
  useEffect(() => {
    document.title = title
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    )
    if (!meta) {
      meta = document.createElement("meta")
      meta.setAttribute("name", "description")
      document.head.appendChild(meta)
    }
    meta.setAttribute("content", description)
  }, [title, description])
}
