export default function Input({ label, ...props }) {
  return (
    <label className="block">
      <span className="font-semibold">{label}</span>
      <input className="mt-2 w-full rounded-xl border border-outline bg-white p-3" {...props} />
    </label>
  )
}