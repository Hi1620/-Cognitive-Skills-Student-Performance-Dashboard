"use client"

import { Lightbulb, TrendingUp, Users, Target } from "lucide-react"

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

interface TeacherInsightsProps {
  students: Student[]
}

export function TeacherInsights({ students }: TeacherInsightsProps) {
  // Generate AI insights based on student data
  const generateInsights = () => {
    const totalStudents = students.length
    const lowRetentionStudents = students.filter((s) => s.retention < 60).length
    const highPerformers = students.filter((s) => s.assessment_score > 90).length
    const lowEngagement = students.filter((s) => s.engagement_time < 30).length
    const focusIssues = students.filter((s) => s.focus < 60).length

    const insights = []

    // Retention insight
    if (lowRetentionStudents > totalStudents * 0.3) {
      insights.push({
        type: "retention",
        icon: <Target className="w-5 h-5" />,
        title: "Focus on Retention Strategies",
        description: `${lowRetentionStudents} students (${Math.round((lowRetentionStudents / totalStudents) * 100)}%) show low retention scores. Consider implementing spaced repetition and memory palace techniques.`,
        action: "Award more badges for retention improvements to motivate struggling learners.",
        priority: "high",
      })
    }

    // Engagement insight
    if (lowEngagement > totalStudents * 0.25) {
      insights.push({
        type: "engagement",
        icon: <TrendingUp className="w-5 h-5" />,
        title: "Boost Student Engagement",
        description: `${lowEngagement} students have low engagement time. Gamification elements could increase motivation.`,
        action: "Introduce weekly challenges and team-based competitions to increase engagement.",
        priority: "medium",
      })
    }

    // Focus insight
    if (focusIssues > totalStudents * 0.2) {
      insights.push({
        type: "focus",
        icon: <Lightbulb className="w-5 h-5" />,
        title: "Address Focus Challenges",
        description: `${focusIssues} students struggle with focus. Consider shorter learning sessions with breaks.`,
        action: "Implement the Pomodoro technique and award focus badges for sustained attention.",
        priority: "medium",
      })
    }

    // High performer insight
    if (highPerformers > 0) {
      insights.push({
        type: "excellence",
        icon: <Users className="w-5 h-5" />,
        title: "Leverage High Performers",
        description: `${highPerformers} students are excelling. They could mentor struggling peers.`,
        action: "Create peer mentoring programs and leadership badges for top performers.",
        priority: "low",
      })
    }

    // Default insight if no specific patterns
    if (insights.length === 0) {
      insights.push({
        type: "general",
        icon: <Lightbulb className="w-5 h-5" />,
        title: "Maintain Current Momentum",
        description: "Students are showing balanced performance across cognitive skills.",
        action: "Continue current teaching strategies and introduce variety to maintain engagement.",
        priority: "low",
      })
    }

    return insights
  }

  const insights = generateInsights()

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "border-red-200 bg-red-50"
      case "medium":
        return "border-yellow-200 bg-yellow-50"
      case "low":
        return "border-green-200 bg-green-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-100 text-red-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Teacher Insights</h2>
        <p className="text-muted-foreground">AI-generated recommendations based on student performance data</p>
      </div>

      <div className="space-y-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`rounded-xl p-6 border-2 ${getPriorityColor(insight.priority)} hover:shadow-lg transition-all duration-300`}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                {insight.icon}
              </div>

              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-foreground">{insight.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityBadge(insight.priority)}`}>
                    {insight.priority.toUpperCase()} PRIORITY
                  </span>
                </div>

                <p className="text-muted-foreground">{insight.description}</p>

                <div className="bg-white/50 rounded-lg p-4 border border-white/20">
                  <div className="flex items-start gap-2">
                    <Lightbulb className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Recommended Action:</p>
                      <p className="text-sm text-muted-foreground">{insight.action}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Stats Summary */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Performance Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground mb-1">
              {students.filter((s) => s.assessment_score > 90).length}
            </div>
            <div className="text-xs text-muted-foreground">Top Performers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground mb-1">
              {students.filter((s) => s.retention < 60).length}
            </div>
            <div className="text-xs text-muted-foreground">Need Retention Help</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground mb-1">
              {students.filter((s) => s.engagement_time > 50).length}
            </div>
            <div className="text-xs text-muted-foreground">Highly Engaged</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-foreground mb-1">
              {Math.round(students.reduce((sum, s) => sum + s.assessment_score, 0) / students.length)}%
            </div>
            <div className="text-xs text-muted-foreground">Class Average</div>
          </div>
        </div>
      </div>
    </div>
  )
}
