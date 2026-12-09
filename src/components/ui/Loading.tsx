export function Loading({ label = 'កំពុងបើក…' }: { label?: string }) {
  return (
    <div role="status" className="flex items-center justify-center gap-3 py-24 text-lg">
      <span className="h-5 w-5 animate-spin rounded-full border-4 border-brown border-t-sun" aria-hidden="true" />
      {label}
    </div>
  )
}
