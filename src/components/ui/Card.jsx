export default function Card({ className = '', ...props }) {
  return <div className={`rounded-2xl bg-white p-6 ${className}`} {...props} />
}