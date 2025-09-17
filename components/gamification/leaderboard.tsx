"use client"

import { Trophy, Medal, Award } from "lucide-react"

interface Student {
  id: number
  name: string
  class: string
  attention: number
  memory: number
  retention: number
  focus: number
  comprehension: number
  reasoning: number
  assessment_score: number
  engagement_time: number
  cluster: number
}

interface LeaderboardProps {
  students: Student[]
}

export function Leaderboard({ students }: LeaderboardProps) {
  // Sort students by assessment score and get top 5
  const topStudents = students.sort((a, b) => b.assessment_score - a.assessment_score).slice(0, 5)

  // Function to get badges for a student
  const getBadges = (student: Student) => {
    const badges = []
    if (student.focus > 85) badges.push("🏆")
    if (student.retention > 75) badges.push("📚")
    if (student.assessment_score > 90) badges.push("🚀")
    if (student.engagement_time > 50) badges.push("⏱")
    return badges
  }

  // Function to get rank icon
  const getRankIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Trophy className="w-6 h-6 text-yellow-500" />
      case 1:
        return <Medal className="w-6 h-6 text-gray-400" />
      case 2:
        return <Award className="w-6 h-6 text-amber-600" />
      default:
        return (
          <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm font-semibold">
            {index + 1}
          </div>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Leaderboard</h2>
        <p className="text-muted-foreground">Top 5 students ranked by assessment scores</p>
      </div>

      <div className="bg-card rounded-xl border border-border overflow-hidden">
        <div className="p-6">
          <div className="space-y-4">
            {topStudents.map((student, index) => (
              <div
                key={student.id}
                className={`flex items-center gap-4 p-4 rounded-lg transition-all duration-300 hover:scale-105 ${
                  index === 0
                    ? "bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200"
                    : index === 1
                      ? "bg-gradient-to-r from-gray-50 to-slate-50 border border-gray-200"
                      : index === 2
                        ? "bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200"
                        : "bg-muted/50 border border-border"
                }`}
              >
                {/* Rank */}
                <div className="flex-shrink-0">{getRankIcon(index)}</div>

                {/* Student Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground truncate">{student.name}</h3>
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">{student.class}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">Score:</span>
                    <span className="font-semibold text-foreground">{student.assessment_score}%</span>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex-shrink-0">
                  <div className="flex items-center gap-1">
                    {getBadges(student).map((badge, badgeIndex) => (
                      <span
                        key={badgeIndex}
                        className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-sm hover:scale-110 transition-transform"
                        title="Achievement Badge"
                      >
                        {badge}
                      </span>
                    ))}
                    {getBadges(student).length === 0 && (
                      <span className="text-xs text-muted-foreground">No badges yet</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary Footer */}
        <div className="px-6 py-4 bg-muted/30 border-t border-border">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Showing top {topStudents.length} of {students.length} students
            </span>
            <span className="text-muted-foreground">
              Average score:{" "}
              {Math.round(topStudents.reduce((sum, s) => sum + s.assessment_score, 0) / topStudents.length)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
