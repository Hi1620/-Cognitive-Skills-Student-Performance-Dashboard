"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { TrendingUp, AlertCircle, CheckCircle, Brain } from "lucide-react"

interface QuickInsight {
  id: string
  type: "positive" | "warning" | "info"
  title: string
  description: string
  icon: React.ReactNode
}

export function QuickInsights() {
  const [insights, setInsights] = useState<QuickInsight[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateInsights = async () => {
      try {
        const response = await fetch("/students.json")
        const students = await response.json()

        // Generate dynamic insights based on data
        const avgAttention = students.reduce((sum: number, s: any) => sum + s.attention, 0) / students.length
        const avgScore = students.reduce((sum: number, s: any) => sum + s.assessment_score, 0) / students.length
        const highPerformers = students.filter((s: any) => s.assessment_score >= 90).length

        const generatedInsights: QuickInsight[] = [
          {
            id: "1",
            type: avgAttention > 80 ? "positive" : "warning",
            title: "Attention Levels",
            description: `Average attention score is ${Math.round(avgAttention)}% - ${avgAttention > 80 ? "excellent focus across students" : "room for improvement in focus"}`,
            icon: <Brain className="w-5 h-5" />,
          },
          {
            id: "2",
            type: "info",
            title: "Performance Distribution",
            description: `${highPerformers} students (${Math.round((highPerformers / students.length) * 100)}%) are high performers with 90%+ scores`,
            icon: <TrendingUp className="w-5 h-5" />,
          },
          {
            id: "3",
            type: avgScore > 85 ? "positive" : "warning",
            title: "Overall Performance",
            description: `Class average of ${Math.round(avgScore)}% indicates ${avgScore > 85 ? "strong academic performance" : "potential areas for improvement"}`,
            icon: avgScore > 85 ? <CheckCircle className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />,
          },
        ]

        setInsights(generatedInsights)
      } catch (error) {
        console.error("Error generating insights:", error)
      } finally {
        setLoading(false)
      }
    }

    generateInsights()
  }, [])

  if (loading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="p-4 animate-pulse">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-muted rounded-lg"></div>
              <div className="flex-1">
                <div className="h-4 bg-muted rounded mb-2"></div>
                <div className="h-3 bg-muted rounded w-3/4"></div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-foreground mb-4 font-[family-name:var(--font-poppins)]">
        Quick Insights
      </h3>
      {insights.map((insight, index) => (
        <Card
          key={insight.id}
          className="p-4 hover:shadow-md transition-all duration-300 border-border/50"
          style={{
            animationDelay: `${index * 200}ms`,
            animation: "fadeInUp 0.6s ease-out forwards",
            opacity: 0,
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                insight.type === "positive"
                  ? "bg-green-100 text-green-600"
                  : insight.type === "warning"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-blue-100 text-blue-600"
              }`}
            >
              {insight.icon}
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground mb-1">{insight.title}</h4>
              <p className="text-sm text-muted-foreground">{insight.description}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
