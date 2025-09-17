"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import {
  Scatter,
  ScatterChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts"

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

interface ScatterData {
  attention: number
  score: number
  name: string
  class: string
}

export function AttentionScatterPlot() {
  const [data, setData] = useState<ScatterData[]>([])
  const [loading, setLoading] = useState(true)
  const [trendLine, setTrendLine] = useState<{ slope: number; intercept: number } | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/students.json")
        const students: StudentData[] = await response.json()

        const scatterData: ScatterData[] = students.map((student) => ({
          attention: student.attention,
          score: student.assessment_score,
          name: student.name,
          class: student.class,
        }))

        // Calculate simple linear regression for trend line
        const n = scatterData.length
        const sumX = scatterData.reduce((sum, d) => sum + d.attention, 0)
        const sumY = scatterData.reduce((sum, d) => sum + d.score, 0)
        const sumXY = scatterData.reduce((sum, d) => sum + d.attention * d.score, 0)
        const sumXX = scatterData.reduce((sum, d) => sum + d.attention * d.attention, 0)

        const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)
        const intercept = (sumY - slope * sumX) / n

        setData(scatterData)
        setTrendLine({ slope, intercept })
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
        Attention vs Assessment Score Correlation
      </h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis
              type="number"
              dataKey="attention"
              name="Attention"
              domain={[60, 100]}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <YAxis
              type="number"
              dataKey="score"
              name="Assessment Score"
              domain={[60, 100]}
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
            />
            <Tooltip
              cursor={{ strokeDasharray: "3 3" }}
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                color: "hsl(var(--card-foreground))",
              }}
              formatter={(value, name, props) => [`${value}%`, name === "attention" ? "Attention" : "Assessment Score"]}
              labelFormatter={(label, payload) => {
                if (payload && payload[0]) {
                  return `${payload[0].payload.name} (${payload[0].payload.class})`
                }
                return ""
              }}
            />
            <Scatter name="Students" dataKey="score" fill="hsl(var(--chart-3))" fillOpacity={0.7} />
            {trendLine && (
              <ReferenceLine
                segment={[
                  { x: 60, y: trendLine.slope * 60 + trendLine.intercept },
                  { x: 100, y: trendLine.slope * 100 + trendLine.intercept },
                ]}
                stroke="hsl(var(--chart-1))"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
            )}
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm text-muted-foreground mt-2">
        Trend line shows the correlation between attention levels and assessment performance
      </p>
    </Card>
  )
}
