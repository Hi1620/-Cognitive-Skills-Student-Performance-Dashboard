"use client"

import { useState, useEffect } from "react"
import { ModelPerformanceCards } from "@/components/predictions/model-performance-cards"
import { PredictedVsActualChart } from "@/components/predictions/predicted-vs-actual-chart"
import { FeatureImportanceChart } from "@/components/predictions/feature-importance-chart"
import { AIInsightsCard } from "@/components/predictions/ai-insights-card"
import { WhatIfSimulator } from "@/components/predictions/what-if-simulator"
import { Brain, Sparkles } from "lucide-react"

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

export default function PredictionsPage() {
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
      <div className="p-6 min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="animate-pulse space-y-8">
          <div className="space-y-4">
            <div className="h-10 bg-muted rounded-lg w-1/3"></div>
            <div className="h-6 bg-muted rounded w-2/3"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-40 bg-muted rounded-xl shadow-sm"></div>
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 bg-muted rounded-xl shadow-sm"></div>
            <div className="h-96 bg-muted rounded-xl shadow-sm"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="p-6 space-y-8">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 p-8 border border-border/50">
          <div className="absolute top-4 right-4 opacity-20">
            <Brain className="w-16 h-16 text-primary" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-primary/20">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h1 className="text-4xl font-bold text-foreground font-sans">Predictions & Insights</h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Harness the power of machine learning to predict student performance, identify key success factors, and
              make data-driven educational decisions.
            </p>
          </div>
        </div>

        <div className="animate-fade-in-up">
          <ModelPerformanceCards students={students} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
            <PredictedVsActualChart students={students} />
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <FeatureImportanceChart students={students} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <AIInsightsCard students={students} />
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <WhatIfSimulator students={students} />
          </div>
        </div>
      </div>
    </div>
  )
}
