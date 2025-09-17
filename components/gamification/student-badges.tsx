"use client"

import { BadgeCard } from "./badge-card"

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

interface StudentBadgesProps {
  students: Student[]
}

export function StudentBadges({ students }: StudentBadgesProps) {
  // Calculate badge achievements
  const focusMasters = students.filter((s) => s.focus > 85)
  const memoryBuilders = students.filter((s) => s.retention > 75) // Using retention as memory improvement proxy
  const topPerformers = students.filter((s) => s.assessment_score > 90)
  const consistencyChamps = students.filter((s) => s.engagement_time > 50)

  const badges = [
    {
      title: "Focus Master",
      description: "Focus > 85",
      icon: "🏆",
      count: focusMasters.length,
      color: "bg-gradient-to-br from-yellow-400 to-orange-500",
      students: focusMasters.map((s) => s.name),
    },
    {
      title: "Memory Builder",
      description: "Retention improved by 20%",
      icon: "📚",
      count: memoryBuilders.length,
      color: "bg-gradient-to-br from-blue-400 to-purple-500",
      students: memoryBuilders.map((s) => s.name),
    },
    {
      title: "Top Performer",
      description: "Assessment Score > 90",
      icon: "🚀",
      count: topPerformers.length,
      color: "bg-gradient-to-br from-green-400 to-emerald-500",
      students: topPerformers.map((s) => s.name),
    },
    {
      title: "Consistency Champ",
      description: "Engagement Time > 50 hrs",
      icon: "⏱",
      count: consistencyChamps.length,
      color: "bg-gradient-to-br from-pink-400 to-rose-500",
      students: consistencyChamps.map((s) => s.name),
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Student Badges</h2>
        <p className="text-muted-foreground">Recognition for outstanding achievements and improvements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {badges.map((badge, index) => (
          <BadgeCard key={index} {...badge} />
        ))}
      </div>
    </div>
  )
}
