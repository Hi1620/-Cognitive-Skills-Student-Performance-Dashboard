"use client"

interface BadgeCardProps {
  title: string
  description: string
  icon: string
  count: number
  color: string
  students: string[]
}

export function BadgeCard({ title, description, icon, count, color, students }: BadgeCardProps) {
  return (
    <div className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 hover:scale-105">
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-2xl`}>{icon}</div>
        <div>
          <h3 className="font-semibold text-lg text-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-foreground">{count}</div>
        <div className="text-sm text-muted-foreground">students earned</div>
      </div>

      {students.length > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground mb-2">Recent achievers:</p>
          <div className="flex flex-wrap gap-1">
            {students.slice(0, 3).map((student, index) => (
              <span key={index} className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                {student}
              </span>
            ))}
            {students.length > 3 && (
              <span className="px-2 py-1 bg-muted rounded-full text-xs text-muted-foreground">
                +{students.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
