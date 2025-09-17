"use client"

import { useEffect, useState } from "react"
import { KPICard } from "./kpi-card"
import { Brain, Target, Eye, Clock, TrendingUp, Users } from "lucide-react"

interface StudentData {
  student_id: number
  name: string
  class: string
  comprehension: number
  attention: number
  focus: number
  retention: number
  assessment_score: number
  engagement_time: number
}

interface OverviewStats {
  avgAssessmentScore: number
  avgComprehension: number
  avgAttention: number
  avgFocus: number
  avgRetention: number
  avgEngagementTime: number
  totalStudents: number
}

export function OverviewStats() {
  const [stats, setStats] = useState<OverviewStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/students.json")
        const students: StudentData[] = await response.json()

        const totalStudents = students.length
        const avgAssessmentScore = Math.round(
          students.reduce((sum, student) => sum + student.assessment_score, 0) / totalStudents,
        )
        const avgComprehension = Math.round(
          students.reduce((sum, student) => sum + student.comprehension, 0) / totalStudents,
        )
        const avgAttention = Math.round(students.reduce((sum, student) => sum + student.attention, 0) / totalStudents)
        const avgFocus = Math.round(students.reduce((sum, student) => sum + student.focus, 0) / totalStudents)
        const avgRetention = Math.round(students.reduce((sum, student) => sum + student.retention, 0) / totalStudents)
        const avgEngagementTime = Math.round(
          students.reduce((sum, student) => sum + student.engagement_time, 0) / totalStudents,
        )

        setStats({
          avgAssessmentScore,
          avgComprehension,
          avgAttention,
          avgFocus,
          avgRetention,
          avgEngagementTime,
          totalStudents,
        })
      } catch (error) {
        console.error("Error fetching student data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-card rounded-xl p-6 border border-border animate-pulse">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-8 bg-muted rounded w-16"></div>
              </div>
              <div className="w-12 h-12 bg-muted rounded-xl"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (!stats) {
    return <div className="text-center text-muted-foreground">Failed to load statistics</div>
  }

  return (
    <div className="space-y-8">
      {/* Primary KPIs */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 font-[family-name:var(--font-poppins)]">
          Performance Overview
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard
            title="Average Assessment Score"
            value={stats.avgAssessmentScore}
            unit="%"
            icon={<Target className="w-6 h-6" />}
            gradient="gradient-primary"
            delay={0}
          />
          <KPICard
            title="Average Comprehension"
            value={stats.avgComprehension}
            unit="%"
            icon={<Brain className="w-6 h-6" />}
            gradient="gradient-secondary"
            delay={200}
          />
          <KPICard
            title="Average Attention"
            value={stats.avgAttention}
            unit="%"
            icon={<Eye className="w-6 h-6" />}
            gradient="gradient-accent"
            delay={400}
          />
          <KPICard
            title="Engagement Time"
            value={stats.avgEngagementTime}
            unit="min"
            icon={<Clock className="w-6 h-6" />}
            gradient="gradient-primary"
            delay={600}
          />
        </div>
      </div>

      {/* Secondary KPIs */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 font-[family-name:var(--font-poppins)]">
          Cognitive Skills Breakdown
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <KPICard
            title="Average Focus"
            value={stats.avgFocus}
            unit="%"
            icon={<TrendingUp className="w-6 h-6" />}
            gradient="gradient-secondary"
            delay={800}
          />
          <KPICard
            title="Average Retention"
            value={stats.avgRetention}
            unit="%"
            icon={<Brain className="w-6 h-6" />}
            gradient="gradient-accent"
            delay={1000}
          />
          <KPICard
            title="Total Students"
            value={stats.totalStudents}
            icon={<Users className="w-6 h-6" />}
            gradient="gradient-primary"
            delay={1200}
          />
        </div>
      </div>
    </div>
  )
}
