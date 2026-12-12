import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function KolomInput({ label, type = 'text', salah = false, ...props }) {
  const [terlihat, setTerlihat] = useState(false)
  const sandi = type === 'password'
  const id = `kolom-${props.name}`

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <div className="relative mt-1">
        <input
          id={id}
          type={sandi && terlihat ? 'text' : type}
          aria-invalid={salah}
          className={`h-12 w-full rounded-xl border px-4 outline-none placeholder:text-muted/60 focus:ring-2 focus:ring-primary ${
            sandi ? 'pr-12' : ''
          } ${salah ? 'border-red-400' : 'border-outline'}`}
          {...props}
        />
        {sandi && (
          <button
            type="button"
            onClick={() => setTerlihat(!terlihat)}
            aria-label={terlihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted hover:text-primary"
          >
            {terlihat ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  )
}