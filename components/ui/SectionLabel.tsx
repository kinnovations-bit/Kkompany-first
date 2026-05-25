import { cn } from '@/utils/cn'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  light?: boolean
}

export function SectionLabel({ children, className, light }: SectionLabelProps) {
  return (
    <div
      className={cn(
        'flex items-center gap-2 text-[10.5px] font-bold tracking-[3px] uppercase mb-[18px]',
        light ? 'text-orange' : 'text-orange',
        className
      )}
    >
      <span className="block w-5 h-[1.5px] bg-orange flex-shrink-0" />
      {children}
    </div>
  )
}
