export type NetworkVariant =
  | "home"
  | "services"
  | "about"
  | "process"
  | "contact"

export type NetworkNode = {
  /** x in the 1000-wide layout space */
  x: number
  /** y in the 620-tall layout space */
  y: number
  /** label drawn under the node (when showLabels) */
  label?: string
  /** number drawn inside the node (process steps) */
  number?: string
  /** hub = large Z/phone node; node = standard; small = filler dot */
  kind?: "hub" | "node" | "small"
  /** hub icon — only meaningful on kind: "hub" */
  hubIcon?: "z" | "phone"
}

export type NetworkLayout = {
  nodes: NetworkNode[]
  /** edges as [fromIndex, toIndex] pairs into `nodes` */
  edges: Array<[number, number]>
}

/**
 * Single source of truth for the five page network constellations.
 * Coordinates live in a 1000 × 620 space; the hero headline occupies
 * the left half (x 0–540), so primary hubs and dense geometry live
 * on the right (x 580–940) where they frame the copy cleanly.
 */
export const NETWORK_LAYOUTS: Record<NetworkVariant, NetworkLayout> = {
  /** Home: all five services around the Z hub, framed cleanly right of the headline. */
  home: {
    nodes: [
      { x: 760, y: 295, label: "One team", kind: "hub", hubIcon: "z" },
      { x: 600, y: 145, label: "IT Support" },
      { x: 775, y: 95, label: "Networking" },
      { x: 915, y: 195, label: "Web Design" },
      { x: 895, y: 415, label: "Cybersecurity" },
      { x: 645, y: 475, label: "Freelancing" },
      { x: 520, y: 315, kind: "small" },
      { x: 945, y: 310, kind: "small" },
      { x: 745, y: 535, kind: "small" },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [0, 5],
      [1, 2],
      [2, 3],
      [3, 7],
      [7, 4],
      [4, 8],
      [8, 5],
      [5, 6],
      [6, 1],
    ],
  },
  /** Services: five service nodes stepped cleanly across the right/mid field. */
  services: {
    nodes: [
      { x: 530, y: 280, label: "IT Support" },
      { x: 635, y: 175, label: "Networking" },
      { x: 750, y: 270, label: "Web Design", kind: "hub", hubIcon: "z" },
      { x: 865, y: 185, label: "Cybersecurity" },
      { x: 935, y: 315, label: "Freelancing" },
      { x: 585, y: 430, kind: "small" },
      { x: 750, y: 465, kind: "small" },
      { x: 895, y: 430, kind: "small" },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [0, 5],
      [5, 2],
      [2, 6],
      [6, 7],
      [7, 4],
    ],
  },
  /** About: Zecsis hub centered in the dedicated split-hero frame, linking your business and team. */
  about: {
    nodes: [
      { x: 500, y: 310, label: "Zecsis", kind: "hub", hubIcon: "z" },
      { x: 205, y: 310, label: "Your business" },
      { x: 795, y: 310, label: "One team" },
      { x: 500, y: 120, kind: "small" },
      { x: 500, y: 500, kind: "small" },
    ],
    edges: [
      [1, 0],
      [0, 2],
      [1, 3],
      [3, 2],
      [1, 4],
      [4, 2],
    ],
  },
  /** Process: a path through four numbered nodes. */
  process: {
    nodes: [
      { x: 550, y: 410, label: "Assess", number: "1" },
      { x: 675, y: 205, label: "Plan", number: "2" },
      { x: 800, y: 410, label: "Deploy", number: "3" },
      { x: 915, y: 205, label: "Support", number: "4" },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  /** Contact: channels converging on one phone hub on the right. */
  contact: {
    nodes: [
      { x: 785, y: 310, label: "Talk to us", kind: "hub", hubIcon: "phone" },
      { x: 615, y: 155, label: "Call" },
      { x: 915, y: 155, label: "WhatsApp" },
      { x: 615, y: 465, label: "Email" },
      { x: 915, y: 465, label: "Enquiry form" },
    ],
    edges: [
      [0, 1],
      [0, 2],
      [0, 3],
      [0, 4],
      [1, 2],
      [3, 4],
    ],
  },
}
