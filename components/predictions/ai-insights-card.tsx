"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Lightbulb, TrendingUp, Sparkles } from "lucide-react"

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

interface AIInsightsCardProps {
  students: Student[]
}

function generateInsights(students: Student[]) {
  if (students.length === 0) return []

  // Calculate average scores for each skill
  const avgComprehension = students.reduce((sum, s) => sum + s.comprehension, 0) / students.length
  const avgAttention = students.reduce((sum, s) => sum + s.attention, 0) / students.length
  const avgFocus = students.reduce((sum, s) => sum + s.focus, 0) / students.length
  const avgRetention = students.reduce((sum, s) => sum + s.retention, 0) / students.length
  const avgEngagement = students.reduce((sum, s) => sum + s.engagement_time, 0) / students.length

  // Find the strongest and weakest skills
  const skills = [
    { name: "Comprehension", avg: avgComprehension, weight: 0.3 },
    { name: "Attention", avg: avgAttention, weight: 0.25 },
    { name: "Focus", avg: avgFocus, weight: 0.2 },
    { name: "Retention", avg: avgRetention, weight: 0.15 },
    { name: "Engagement Time", avg: avgEngagement, weight: 0.1 },
  ]

  const sortedByAverage = [...skills].sort((a, b) => b.avg - a.avg)
  const sortedByImportance = [...skills].sort((a, b) => b.weight - a.weight)

  const insights = [
    {
      type: "primary",
      icon: Brain,
      title: "Key Performance Drivers",
      content: `${sortedByImportance[0].name} and ${sortedByImportance[1].name} are the strongest predictors of student performance, accounting for ${((sortedByImportance[0].weight + sortedByImportance[1].weight) * 100).toFixed(0)}% of the model's decision-making.`,
    },
    {
      type: "success",
      icon: TrendingUp,
      title: "Strongest Student Skills",
      content: `Students excel most in ${sortedByAverage[0].name} (avg: ${sortedByAverage[0].avg.toFixed(1)}) and ${sortedByAverage[1].name} (avg: ${sortedByAverage[1].avg.toFixed(1)}), indicating strong foundational abilities in these areas.`,
    },
    {
      type: "warning",
      icon: Lightbulb,
      title: "Improvement Opportunities",
      content: `Focus on developing ${sortedByAverage[sortedByAverage.length - 1].name} (avg: ${sortedByAverage[sortedByAverage.length - 1].avg.toFixed(1)}) as it shows the most room for improvement across the student population.`,
    },
  ]

  return insights
}

export function AIInsightsCard({ students }: AIInsightsCardProps) {
  const insights = generateInsights(students)

  const getCardStyles = (type: string) => {
    switch (type) {
      case "primary":
        return {
          border: "border-primary/30",
          bg: "bg-primary/5",
          iconColor: "text-primary",
          accent: "bg-primary/10",
        }
      case "success":
        return {
          border: "border-chart-2/30",
          bg: "bg-chart-2/5",
          iconColor: "text-chart-2",
          accent: "bg-chart-2/10",
        }
      case "warning":
        return {
          border: "border-chart-3/30",
          bg: "bg-chart-3/5",
          iconColor: "text-chart-3",
          accent: "bg-chart-3/10",
        }
      default:
        return {
          border: "border-muted",
          bg: "bg-muted/50",
          iconColor: "text-muted-foreground",
          accent: "bg-muted",
        }
    }
  }

  return (
    <Card className="border-2 border-primary/20 hover:shadow-xl hover:border-primary/40 transition-all duration-300 overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <CardHeader className="relative z-10">
        <CardTitle className="flex items-center gap-3 text-foreground text-xl">
          <div className="p-2 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          AI Insights
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        </CardTitle>
        <CardDescription className="text-base">
          Teacher-friendly explanations of model results and actionable recommendations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 relative z-10">
        {insights.map((insight, index) => {
          const styles = getCardStyles(insight.type)
          return (
            <div
              key={index}
              className={`p-5 rounded-xl ${styles.bg} ${styles.border} border-2 transition-all duration-300 hover:shadow-lg hover:scale-[1.02] group/insight`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`p-3 rounded-xl ${styles.accent} shadow-sm group-hover/insight:shadow-md transition-all duration-300`}
                >
                  <insight.icon className={`h-5 w-5 ${styles.iconColor}`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-base text-foreground mb-3 group-hover/insight:text-primary transition-colors">
                    {insight.title}
                  </h4>
                  <p className="text-sm text-muted-foreground leading-relaxed group-hover/insight:text-foreground/80 transition-colors">
                    {insight.content}
                  </p>
                </div>
              </div>
            </div>
          )
        })}

        <div className="mt-8 p-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-xl border-2 border-primary/20 hover:border-primary/30 transition-all duration-300">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-primary/20">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <span className="text-base font-semibold text-foreground">Model Summary</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This advanced linear regression model analyzes cognitive skill assessments to predict academic performance,
            with weighted importance given to comprehension (30%), attention (25%), and focus (20%) as primary
            indicators of student success.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
