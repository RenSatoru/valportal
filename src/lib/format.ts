const numberFormatter = new Intl.NumberFormat("en-US")

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
})

export function formatNumber(value: number) {
  return numberFormatter.format(value)
}

export function formatDate(value?: string) {
  if (!value) return "—"
  return dateFormatter.format(new Date(value))
}
