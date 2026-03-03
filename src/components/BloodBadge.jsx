const bloodColors = {
  'A+':  { bg: 'bg-red-950/40',    text: 'text-[#E11D48]', border: 'border-red-900/50' },
  'A-':  { bg: 'bg-red-950/40',    text: 'text-[#E11D48]', border: 'border-red-900/50' },
  'B+':  { bg: 'bg-orange-950/40', text: 'text-orange-400', border: 'border-orange-900/50' },
  'B-':  { bg: 'bg-orange-950/40', text: 'text-orange-400', border: 'border-orange-900/50' },
  'AB+': { bg: 'bg-purple-950/40', text: 'text-purple-400', border: 'border-purple-900/50' },
  'AB-': { bg: 'bg-purple-950/40', text: 'text-purple-400', border: 'border-purple-900/50' },
  'O+':  { bg: 'bg-emerald-950/40',text: 'text-emerald-400',border: 'border-emerald-900/50' },
  'O-':  { bg: 'bg-emerald-950/40',text: 'text-emerald-400',border: 'border-emerald-900/50' },
}

export default function BloodBadge({ type, size = 'md', className = '' }) {
  const colors = bloodColors[type] ?? { bg: 'bg-white/10', text: 'text-white', border: 'border-white/10' }

  const sizeClass = size === 'sm'
    ? 'w-8 h-8 text-xs'
    : size === 'lg'
    ? 'w-14 h-14 text-lg'
    : 'w-11 h-11 text-sm'

  return (
    <div className={`
      ${sizeClass} rounded-full border flex items-center justify-center
      font-outfit font-extrabold flex-shrink-0
      ${colors.bg} ${colors.text} ${colors.border}
      ${className}
    `}>
      {type}
    </div>
  )
}
