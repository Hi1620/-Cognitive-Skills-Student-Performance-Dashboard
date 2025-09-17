import { cn } from "@/lib/utils"

interface ProgressBarProps {
  value: number
  max?: number
  className?: string
  showValue?: boolean
}

export function ProgressBar({ value, max = 100, className, showValue = true }: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100)

  const getColorClass = (val: number) => {
    if (val >= 90) return "bg-green-500"
    if (val >= 80) return "bg-blue-500"
    if (val >= 70) return "bg-yellow-500"
    return "bg-red-500"
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
        <div
          className={cn("h-full transition-all duration-500 ease-out", getColorClass(value))}
          style={{ width: `${percentage}%` }}
        />
      </div>
      {showValue && <span className="text-sm font-medium text-muted-foreground min-w-[3rem] text-right">{value}%</span>}
    </div>
  )
}
