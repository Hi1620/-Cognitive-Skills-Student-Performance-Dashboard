"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, Target, AlertTriangle, Brain } from "lucide-react"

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

interface ModelPerformanceCardsProps {
  students: Student[]
}

// Simple linear regression calculation for demonstration
function calculateModelMetrics(students: Student[]) {
  if (students.length === 0) return { r2: 0, mae: 0, mse: 0, modelType: "Linear Regression" }

  // Calculate predicted scores using a simple linear combination
  const predictions = students.map((student) => {
    // Simple model: weighted average of cognitive skills
    const predicted =
      student.comprehension * 0.3 +
      student.attention * 0.25 +
      student.focus * 0.2 +
      student.retention * 0.15 +
      student.engagement_time * 0.1
    return { actual: student.assessment_score, predicted }
  })

  // Calculate R² Score
  const actualMean = predictions.reduce((sum, p) => sum + p.actual, 0) / predictions.length
  const totalSumSquares = predictions.reduce((sum, p) => sum + Math.pow(p.actual - actualMean, 2), 0)
  const residualSumSquares = predictions.reduce((sum, p) => sum + Math.pow(p.actual - p.predicted, 2), 0)
  const r2 = Math.max(0, 1 - residualSumSquares / totalSumSquares)

  // Calculate MAE (Mean Absolute Error)
  const mae = predictions.reduce((sum, p) => sum + Math.abs(p.actual - p.predicted), 0) / predictions.length

  // Calculate MSE (Mean Squared Error)
  const mse = predictions.reduce((sum, p) => sum + Math.pow(p.actual - p.predicted, 2), 0) / predictions.length

  return {
    r2: Math.round(r2 * 1000) / 1000,
    mae: Math.round(mae * 100) / 100,
    mse: Math.round(mse * 100) / 100,
    modelType: "Linear Regression",
  }
}

export function ModelPerformanceCards({ students }: ModelPerformanceCardsProps) {
  const metrics = calculateModelMetrics(students)

  const cards = [
    {
      title: "R² Score",
      value: metrics.r2.toFixed(3),
      description: "Model Accuracy",
      icon: TrendingUp,
      color: "text-chart-1",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20",
      gradient: "from-primary/5 to-primary/10",
    },
    {
      title: "MAE",
      value: metrics.mae.toFixed(2),
      description: "Mean Absolute Error",
      icon: Target,
      color: "text-chart-2",
      bgColor: "bg-secondary/10",
      borderColor: "border-secondary/20",
      gradient: "from-secondary/5 to-secondary/10",
    },
    {
      title: "MSE",
      value: metrics.mse.toFixed(2),
      description: "Mean Squared Error",
      icon: AlertTriangle,
      color: "text-chart-3",
      bgColor: "bg-chart-3/10",
      borderColor: "border-chart-3/20",
      gradient: "from-chart-3/5 to-chart-3/10",
    },
    {
      title: "Model Type",
      value: metrics.modelType,
      description: "Algorithm Used",
      icon: Brain,
      color: "text-chart-5",
      bgColor: "bg-chart-5/10",
      borderColor: "border-chart-5/20",
      gradient: "from-chart-5/5 to-chart-5/10",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <Card
          key={index}
          className={`${card.borderColor} border-2 hover:shadow-xl hover:scale-105 transition-all duration-300 overflow-hidden group`}
        >
          <div
            className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
          />

          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 relative z-10">
            <CardTitle className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
              {card.title}
            </CardTitle>
            <div
              className={`${card.bgColor} p-3 rounded-xl shadow-sm group-hover:shadow-md transition-all duration-300`}
            >
              <card.icon className={`h-5 w-5 ${card.color}`} />
            </div>
          </CardHeader>
          <CardContent className="relative z-10">
            <div className="text-3xl font-bold text-foreground mb-2 group-hover:scale-110 transition-transform duration-300">
              {card.value}
            </div>
            <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
