export default function KolomBerat({ value, onChange }) {
  return (
    <label className="block">
      <span className="text-xs font-semibold">Perkiraan Berat (kg)</span>
      <span className="relative mt-2 block">
        <input
          type="number"
          min="0.1"
          max="1000"
          step="0.01"
          required
          placeholder="Contoh: 2,5"
          value={value}
          onChange={onChange}
          className="h-12 w-full rounded-xl border border-outline bg-white px-4 pr-12 outline-none placeholder:text-muted/60 focus:ring-2 focus:ring-primary"
        />
        <span aria-hidden="true" className="absolute inset-y-0 right-4 flex items-center text-xs text-muted">kg</span>
      </span>
    </label>
  )
}