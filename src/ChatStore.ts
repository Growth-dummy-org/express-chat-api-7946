// Node/Express + TypeScript chat API (build variant 1)

export interface Chat {
  id: number
  name: string
  tags?: string
}

const items: Chat[] = []
let seq = 0

export function all(): Chat[] {
  return items
}

export function add(name: string): Chat {
  const item: Chat = { id: ++seq, name }
  items.push(item)
  return item
}
