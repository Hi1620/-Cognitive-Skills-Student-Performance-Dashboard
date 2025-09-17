"use client"

import { useState, useEffect } from "react"
import { StudentBadges } from "@/components/gamification/student-badges"
import { Leaderboard } from "@/components/gamification/leaderboard"
import { SkillProgression } from "@/components/gamification/skill-progression"
import { ClusterRewards } from "@/components/gamification/cluster-rewards"
import { TeacherInsights } from "@/components/gamification/teacher-insights"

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

export default function GamificationPage() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await fetch("/students.json")
        const data = await response.json()

        const transformedData = data.map((student: any) => ({
          id: student.student_id,
          name: student.name,
          class: student.class,
          attention: student.attention,
          memory: student.memory,
          retention: student.retention,
          focus: student.focus,
          comprehension: student.comprehension,
          reasoning: student.reasoning,
          assessment_score: student.assessment_score,
          engagement_time: student.engagement_time,
          cluster:
            student.cluster === "Exceptional"
              ? 4
              : student.cluster === "High Performer"
                ? 3
                : student.cluster === "Average Performer"
                  ? 2
                  : 1,
        }))

        setStudents(transformedData)
      } catch (error) {
        console.error("Error fetching students:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStudents()
  }, [])

  if (loading) {
    return (
      <div className="p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-muted rounded w-1/3"></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-muted rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-foreground mb-2 font-[family-name:var(--font-poppins)]">
          Gamification & Rewards
        </h1>
        <p className="text-muted-foreground">
          Track student achievements, badges, and progress in a fun and engaging way.
        </p>
      </div>

      <StudentBadges students={students} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Leaderboard students={students} />
        <SkillProgression students={students} />
      </div>

      <ClusterRewards students={students} />

      <TeacherInsights students={students} />
    </div>
  )
}
