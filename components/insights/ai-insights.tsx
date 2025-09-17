"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { InsightCard } from "./insight-card"
import { TrendingUp, Users, Brain, Target, Clock, BookOpen, Eye, Zap } from "lucide-react"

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

interface Insight {
  id: string
  icon: React.ReactNode
  title: string
  description: string
  type: "positive" | "warning" | "info" | "neutral"
  metric?: string
}

export function AIInsights() {
  const [insights, setInsights] = useState<Insight[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const generateInsights = async () => {
      try {
        const response = await fetch("/students.json")
        const students: StudentData[] = await response.json()

        // Calculate comprehensive analytics
        const totalStudents = students.length
        const avgAttention = students.reduce((sum, s) => sum + s.attention, 0) / totalStudents
        const avgScore = students.reduce((sum, s) => sum + s.assessment_score, 0) / totalStudents
        const avgComprehension = students.reduce((sum, s) => sum + s.comprehension, 0) / totalStudents
        const avgFocus = students.reduce((sum, s) => sum + s.focus, 0) / totalStudents
        const avgRetention = students.reduce((sum, s) => sum + s.retention, 0) / totalStudents
        const avgEngagement = students.reduce((sum, s) => sum + s.engagement_time, 0) / totalStudents

        const highPerformers = students.filter((s) => s.assessment_score >= 90)
        const lowPerformers = students.filter((s) => s.assessment_score < 70)
        const attentionIssues = students.filter((s) => s.attention < 75)

        // Calculate correlations
        const attentionScoreCorrelation = calculateCorrelation(
          students.map((s) => s.attention),
          students.map((s) => s.assessment_score),
        )

        const focusScoreCorrelation = calculateCorrelation(
          students.map((s) => s.focus),
          students.map((s) => s.assessment_score),
        )

        // Generate dynamic insights
        const generatedInsights: Insight[] = [
          {
            id: "performance-overview",
            icon: <Target className="w-6 h-6" />,
            title: "Overall Performance Analysis",
            description: `Class average of ${Math.round(avgScore)}% with ${highPerformers.length} high performers (90%+) and ${lowPerformers.length} students needing additional support.`,
            type: avgScore >= 85 ? "positive" : avgScore >= 75 ? "info" : "warning",
            metric: `${Math.round(avgScore)}%`,
          },
          {
            id: "attention-correlation",
            icon: <Eye className="w-6 h-6" />,
            title: "Attention-Performance Correlation",
            description: `${attentionScoreCorrelation > 0.7 ? "Strong positive" : attentionScoreCorrelation > 0.4 ? "Moderate" : "Weak"} correlation (${(attentionScoreCorrelation * 100).toFixed(0)}%) between attention levels and assessment scores. ${attentionIssues.length} students show attention concerns.`,
            type: attentionScoreCorrelation > 0.6 ? "positive" : attentionScoreCorrelation > 0.3 ? "info" : "warning",
            metric: `r=${attentionScoreCorrelation.toFixed(2)}`,
          },
          {
            id: "cognitive-strengths",
            icon: <Brain className="w-6 h-6" />,
            title: "Cognitive Skills Breakdown",
            description: `Strongest skill: ${getStrongestSkill(avgComprehension, avgAttention, avgFocus, avgRetention)} (${Math.round(Math.max(avgComprehension, avgAttention, avgFocus, avgRetention))}%). Focus on improving ${getWeakestSkill(avgComprehension, avgAttention, avgFocus, avgRetention)}.`,
            type: "info",
            metric: `${Math.round(Math.max(avgComprehension, avgAttention, avgFocus, avgRetention))}%`,
          },
          {
            id: "engagement-analysis",
            icon: <Clock className="w-6 h-6" />,
            title: "Engagement Time Insights",
            description: `Average engagement time of ${Math.round(avgEngagement)} minutes. ${students.filter((s) => s.engagement_time >= 50).length} students show high engagement (50+ min), indicating strong learning motivation.`,
            type: avgEngagement >= 45 ? "positive" : avgEngagement >= 35 ? "info" : "warning",
            metric: `${Math.round(avgEngagement)} min`,
          },
          {
            id: "class-distribution",
            icon: <Users className="w-6 h-6" />,
            title: "Class Performance Distribution",
            description: getClassDistributionInsight(students),
            type: "info",
            metric: `${getUniqueClasses(students).length} classes`,
          },
          {
            id: "focus-performance",
            icon: <Zap className="w-6 h-6" />,
            title: "Focus-Performance Relationship",
            description: `Focus shows ${focusScoreCorrelation > 0.6 ? "strong" : focusScoreCorrelation > 0.3 ? "moderate" : "weak"} correlation with performance (${(focusScoreCorrelation * 100).toFixed(0)}%). Students with high focus (85%+) average ${Math.round(students.filter((s) => s.focus >= 85).reduce((sum, s) => sum + s.assessment_score, 0) / students.filter((s) => s.focus >= 85).length || 0)}% on assessments.`,
            type: focusScoreCorrelation > 0.5 ? "positive" : "info",
            metric: `r=${focusScoreCorrelation.toFixed(2)}`,
          },
          {
            id: "improvement-opportunities",
            icon: <TrendingUp className="w-6 h-6" />,
            title: "Key Improvement Opportunities",
            description: getImprovementInsight(students),
            type: "warning",
            metric: `${lowPerformers.length} students`,
          },
          {
            id: "learning-clusters",
            icon: <BookOpen className="w-6 h-6" />,
            title: "Learning Profile Clusters",
            description: getLearningClustersInsight(students),
            type: "info",
            metric: "3 clusters",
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-card rounded-xl p-6 border border-border">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-muted rounded-xl"></div>
                <div className="flex-1">
                  <div className="h-5 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-3/4 mb-1"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {insights.map((insight, index) => (
        <InsightCard
          key={insight.id}
          icon={insight.icon}
          title={insight.title}
          description={insight.description}
          type={insight.type}
          metric={insight.metric}
          delay={index * 150}
        />
      ))}
    </div>
  )
}

// Helper functions
function calculateCorrelation(x: number[], y: number[]): number {
  const n = x.length
  const sumX = x.reduce((a, b) => a + b, 0)
  const sumY = y.reduce((a, b) => a + b, 0)
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0)
  const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0)
  const sumYY = y.reduce((sum, yi) => sum + yi * yi, 0)

  const numerator = n * sumXY - sumX * sumY
  const denominator = Math.sqrt((n * sumXX - sumX * sumX) * (n * sumYY - sumY * sumY))

  return denominator === 0 ? 0 : numerator / denominator
}

function getStrongestSkill(comp: number, att: number, focus: number, ret: number): string {
  const skills = { Comprehension: comp, Attention: att, Focus: focus, Retention: ret }
  return Object.keys(skills).reduce((a, b) =>
    skills[a as keyof typeof skills] > skills[b as keyof typeof skills] ? a : b,
  )
}

function getWeakestSkill(comp: number, att: number, focus: number, ret: number): string {
  const skills = { Comprehension: comp, Attention: att, Focus: focus, Retention: ret }
  return Object.keys(skills).reduce((a, b) =>
    skills[a as keyof typeof skills] < skills[b as keyof typeof skills] ? a : b,
  )
}

function getClassDistributionInsight(students: StudentData[]): string {
  const classByPerformance = students.reduce(
    (acc, student) => {
      if (!acc[student.class]) acc[student.class] = []
      acc[student.class].push(student.assessment_score)
      return acc
    },
    {} as Record<string, number[]>,
  )

  const classAverages = Object.entries(classByPerformance).map(([cls, scores]) => ({
    class: cls,
    avg: scores.reduce((sum, score) => sum + score, 0) / scores.length,
  }))

  const topClass = classAverages.reduce((a, b) => (a.avg > b.avg ? a : b))
  return `Class ${topClass.class} leads with ${Math.round(topClass.avg)}% average. Performance varies by ${Math.round(Math.max(...classAverages.map((c) => c.avg)) - Math.min(...classAverages.map((c) => c.avg)))}% across classes.`
}

function getUniqueClasses(students: StudentData[]): string[] {
  return Array.from(new Set(students.map((s) => s.class)))
}

function getImprovementInsight(students: StudentData[]): string {
  const lowPerformers = students.filter((s) => s.assessment_score < 70)
  if (lowPerformers.length === 0) return "All students performing well above 70% threshold."

  const avgAttentionLow = lowPerformers.reduce((sum, s) => sum + s.attention, 0) / lowPerformers.length
  const avgFocusLow = lowPerformers.reduce((sum, s) => sum + s.focus, 0) / lowPerformers.length

  return `${lowPerformers.length} students need support. Primary areas: ${avgAttentionLow < 70 ? "attention training" : ""} ${avgFocusLow < 70 ? "focus improvement" : ""}. Targeted interventions recommended.`
}

function getLearningClustersInsight(students: StudentData[]): string {
  const highAchievers = students.filter((s) => s.assessment_score >= 85 && s.attention >= 80)
  const strugglingLearners = students.filter((s) => s.assessment_score < 75 || s.attention < 70)
  const averagePerformers = students.filter((s) => !highAchievers.includes(s) && !strugglingLearners.includes(s))

  return `Identified 3 learning clusters: ${highAchievers.length} high achievers (strong across metrics), ${averagePerformers.length} steady performers, and ${strugglingLearners.length} students needing targeted support.`
}
