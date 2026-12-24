export type Reply = {
  name: string
  phone: string
  attending: boolean
  guests: number
  message: string
}
export type SaveReply = (reply: Reply) => Promise<void>

// Optional adapter for an existing endpoint. A missing URL means local preview.
// If your API returns another response shape, pass your own SaveReply instead.
export function postRepliesTo(url?: string): SaveReply | undefined {
  if (!url?.trim()) return undefined
  return async reply => {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {'Content-Type':'application/json', Accept:'application/json'},
        body: JSON.stringify(reply),
        signal: controller.signal,
      })
      if (!response.ok) throw new Error('RSVP rejected')
      if (response.status === 204) return
      const data = await response.json()
      if (data?.ok !== true) throw new Error('Unconfirmed RSVP')
    } finally {
      window.clearTimeout(timeout)
    }
  }
}
