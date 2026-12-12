const gaya = {
  primary: 'bg-primary text-white',
  outline: 'border border-outline bg-white',
}

export default function Button({ variant = 'primary', className = '', ...props }) {
  return (
    <button
      className={`rounded-full px-5 py-3 disabled:opacity-50 ${gaya[variant]} ${className}`}
      {...props}
    />
  )
}