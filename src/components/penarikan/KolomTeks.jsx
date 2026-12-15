export default function KolomTeks({ label, ...props }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold">{label}</span>
      <input
        className="mt-2 h-12 w-full rounded-xl border border-outline bg-white px-4 outline-none placeholder:text-muted/60 focus:ring-2 focus:ring-primary"
        {...props}
      />
    </label>
  )
}