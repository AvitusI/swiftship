import { Icon } from './ui/Icon'

export function Logo({
  size = 'md',
  onDark = false,
}: {
  size?: 'sm' | 'md'
  onDark?: boolean
}) {
  const box = size === 'sm' ? 'size-8' : 'size-9'
  const text = size === 'sm' ? 'text-lg' : 'text-xl'
  return (
    <div className="flex items-center gap-2.5">
      <div
        className={`grid ${box} place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-sm`}
      >
        <Icon name="truck" size={size === 'sm' ? 18 : 20} />
      </div>
      <span
        className={`${text} font-display font-bold tracking-tight ${
          onDark ? 'text-white' : 'text-ink-900'
        }`}
      >
        Swift<span className="text-brand-500">Ship</span>
      </span>
    </div>
  )
}
