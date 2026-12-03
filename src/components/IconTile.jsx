import { getIcon } from '../lib/icons'

/** Kotak ikon SVG berwarna (pengganti emoji). `color` = hex 6 digit, mis. '#2DD4BF'. */
export default function IconTile({ name, color = '#2DD4BF', size = 'md', className = '' }) {
  const Icon = getIcon(name)
  const box = size === 'lg' ? 'w-12 h-12' : 'w-11 h-11'
  return (
    <span
      aria-hidden="true"
      className={`${box} rounded-xl shrink-0 inline-flex items-center justify-center border ${className}`}
      style={{ color, borderColor: `${color}40`, background: `${color}14` }}
    >
      <Icon className={size === 'lg' ? 'w-6 h-6' : 'w-5 h-5'} />
    </span>
  )
}
