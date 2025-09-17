"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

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

interface SkillsData {
  skill: string
  average: number
  score: number
}

export function SkillsBarChart() {
  const [data, setData] = useState<SkillsData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/students.json")
        const students: StudentData[] = await response.json()

        const avgComprehension = students.reduce((sum, s) => sum + s.comprehension, 0) / students.length
        const avgAttention = students.reduce((sum, s) => sum + s.attention, 0) / students.length
        const avgFocus = students.reduce((sum, s) => sum + s.focus, 0) / students.length
        const avgRetention = students.reduce((sum, s) => sum + s.retention, 0) / students.length
        const avgScore = students.reduce((sum, s) => sum + s.assessment_score, 0) / students.length

        const chartData: SkillsData[] = [
          { skill: "Comprehension", average: Math.round(avgComprehension), score: Math.round(avgScore) },
          { skill: "Attention", average: Math.round(avgAttention), score: Math.round(avgScore) },
          { skill: "Focus", average: Math.round(avgFocus), score: Math.round(avgScore) },
          { skill: "Retention", average: Math.round(avgRetention), score: Math.round(avgScore) },
        ]

        setData(chartData)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded mb-4 w-48"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 font-[family-name:var(--font-poppins)]">
        Cognitive Skills vs Assessment Performance
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="skill" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--card-foreground))",
              }}
            />
            <Legend />
            <Bar dataKey="average" name="Skill Average" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="score" name="Assessment Score" fill="#10b981" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
