"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from "recharts"
import { Sparkles, TrendingDown, Lightbulb, Target } from "lucide-react"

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
  memory?: number
  reasoning?: number
}

interface RadarData {
  skill: string
  value: number
  fullMark: number
}

export function StudentRadarChart() {
  const [students, setStudents] = useState<StudentData[]>([])
  const [selectedStudent, setSelectedStudent] = useState<StudentData | null>(null)
  const [radarData, setRadarData] = useState<RadarData[]>([])
  const [loading, setLoading] = useState(true)
  const [aiInsights, setAiInsights] = useState<{
    weaknesses: string[]
    strengths: string[]
    recommendations: string[]
    predictions: string
  } | null>(null)
  const [showInsights, setShowInsights] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/students.json")
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const studentsData: StudentData[] = await response.json()
        setStudents(studentsData)
        setSelectedStudent(studentsData[0]) // Default to first student
      } catch (error) {
        console.error("Error fetching student data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  useEffect(() => {
    if (selectedStudent) {
      const data: RadarData[] = [
        { skill: "Comprehension", value: selectedStudent.comprehension, fullMark: 100 },
        { skill: "Attention", value: selectedStudent.attention, fullMark: 100 },
        { skill: "Focus", value: selectedStudent.focus, fullMark: 100 },
        { skill: "Retention", value: selectedStudent.retention, fullMark: 100 },
        { skill: "Assessment", value: selectedStudent.assessment_score, fullMark: 100 },
        { skill: "Engagement", value: selectedStudent.engagement_time, fullMark: 60 }, // Max 60 minutes
        { skill: "Memory", value: selectedStudent.memory || 0, fullMark: 100 },
        { skill: "Reasoning", value: selectedStudent.reasoning || 0, fullMark: 100 },
      ]
      setRadarData(data)
    }
  }, [selectedStudent])

  const generateAIInsights = () => {
    if (!selectedStudent) return

    const skills = {
      comprehension: selectedStudent.comprehension,
      attention: selectedStudent.attention,
      focus: selectedStudent.focus,
      retention: selectedStudent.retention,
      memory: selectedStudent.memory || 0,
      reasoning: selectedStudent.reasoning || 0,
    }

    // Identify weaknesses (scores below 70)
    const weaknesses = Object.entries(skills)
      .filter(([_, score]) => score < 70)
      .map(([skill, score]) => `${skill.charAt(0).toUpperCase() + skill.slice(1)}: ${score}%`)

    // Identify strengths (scores above 80)
    const strengths = Object.entries(skills)
      .filter(([_, score]) => score >= 80)
      .map(([skill, score]) => `${skill.charAt(0).toUpperCase() + skill.slice(1)}: ${score}%`)

    // Generate recommendations based on weaknesses
    const recommendations = []
    if (skills.attention < 70) {
      recommendations.push("Use shorter learning sessions with frequent breaks")
      recommendations.push("Incorporate interactive activities to maintain engagement")
    }
    if (skills.focus < 70) {
      recommendations.push("Create a distraction-free learning environment")
      recommendations.push("Practice mindfulness exercises before study sessions")
    }
    if (skills.comprehension < 70) {
      recommendations.push("Break down complex concepts into smaller parts")
      recommendations.push("Use visual aids and real-world examples")
    }
    if (skills.retention < 70) {
      recommendations.push("Implement spaced repetition techniques")
      recommendations.push("Use active recall methods and practice tests")
    }
    if (skills.memory < 70) {
      recommendations.push("Teach memory techniques like mnemonics")
      recommendations.push("Encourage regular review of previously learned material")
    }
    if (skills.reasoning < 70) {
      recommendations.push("Practice problem-solving with step-by-step guidance")
      recommendations.push("Encourage critical thinking through questioning")
    }

    // Generate prediction
    const avgScore = Object.values(skills).reduce((a, b) => a + b, 0) / Object.values(skills).length
    let prediction = ""
    if (avgScore >= 85) {
      prediction = "Excellent potential for advanced learning. Consider enrichment activities."
    } else if (avgScore >= 70) {
      prediction = "Good foundation. Focus on strengthening weaker areas for optimal performance."
    } else {
      prediction = "Requires targeted support. Implement recommended strategies consistently."
    }

    setAiInsights({
      weaknesses: weaknesses.length > 0 ? weaknesses : ["No significant weaknesses identified"],
      strengths: strengths.length > 0 ? strengths : ["Developing strengths in multiple areas"],
      recommendations: recommendations.length > 0 ? recommendations : ["Continue current learning approach"],
      predictions: prediction,
    })
    setShowInsights(true)
  }

  if (loading) {
    return (
      <Card className="p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded mb-4 w-48"></div>
          <div className="h-8 bg-muted rounded mb-4 w-32"></div>
          <div className="h-64 bg-muted rounded"></div>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground font-[family-name:var(--font-poppins)]">
          Individual Student Profile
        </h3>
        <div className="flex items-center gap-2">
          <Dialog open={showInsights} onOpenChange={setShowInsights}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                onClick={generateAIInsights}
                className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border-purple-300/30 hover:from-purple-500/20 hover:to-blue-500/20 transition-all duration-300"
              >
                <Sparkles className="h-4 w-4 mr-1 text-purple-600" />
                AI Insights
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-purple-600" />
                  AI Analysis for {selectedStudent?.name}
                </DialogTitle>
              </DialogHeader>

              {aiInsights && (
                <div className="space-y-6">
                  {/* Weaknesses Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <TrendingDown className="h-4 w-4 text-red-500" />
                      <h4 className="font-semibold text-red-700">Areas for Improvement</h4>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg">
                      <ul className="space-y-1">
                        {aiInsights.weaknesses.map((weakness, index) => (
                          <li key={index} className="text-sm text-red-800">
                            • {weakness}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Strengths Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-green-500" />
                      <h4 className="font-semibold text-green-700">Strengths</h4>
                    </div>
                    <div className="bg-green-50 p-3 rounded-lg">
                      <ul className="space-y-1">
                        {aiInsights.strengths.map((strength, index) => (
                          <li key={index} className="text-sm text-green-800">
                            • {strength}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Recommendations Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-4 w-4 text-blue-500" />
                      <h4 className="font-semibold text-blue-700">Recommended Strategies</h4>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <ul className="space-y-1">
                        {aiInsights.recommendations.map((rec, index) => (
                          <li key={index} className="text-sm text-blue-800">
                            • {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Predictions Section */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-purple-500" />
                      <h4 className="font-semibold text-purple-700">Learning Outlook</h4>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <p className="text-sm text-purple-800">{aiInsights.predictions}</p>
                    </div>
                  </div>
                </div>
              )}
            </DialogContent>
          </Dialog>

          <Select
            value={selectedStudent?.student_id.toString()}
            onValueChange={(value) => {
              const student = students.find((s) => s.student_id.toString() === value)
              setSelectedStudent(student || null)
            }}
          >
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Select a student" />
            </SelectTrigger>
            <SelectContent>
              {students.map((student) => (
                <SelectItem key={student.student_id} value={student.student_id.toString()}>
                  {student.name} ({student.class})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={radarData} margin={{ top: 20, right: 80, bottom: 20, left: 80 }}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
            />
            <Radar
              name={selectedStudent?.name}
              dataKey="value"
              stroke="hsl(var(--chart-4))"
              fill="hsl(var(--chart-4))"
              fillOpacity={0.3}
              strokeWidth={2}
            />
            <Legend />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {selectedStudent && (
        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
          <h4 className="font-medium text-foreground mb-2">
            {selectedStudent.name} - Class {selectedStudent.class}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm">
            <div>
              Comprehension: <span className="font-medium">{selectedStudent.comprehension}%</span>
            </div>
            <div>
              Attention: <span className="font-medium">{selectedStudent.attention}%</span>
            </div>
            <div>
              Focus: <span className="font-medium">{selectedStudent.focus}%</span>
            </div>
            <div>
              Retention: <span className="font-medium">{selectedStudent.retention}%</span>
            </div>
            <div>
              Assessment: <span className="font-medium">{selectedStudent.assessment_score}%</span>
            </div>
            <div>
              Engagement: <span className="font-medium">{selectedStudent.engagement_time} min</span>
            </div>
            <div>
              Memory: <span className="font-medium">{selectedStudent.memory || 0}%</span>
            </div>
            <div>
              Reasoning: <span className="font-medium">{selectedStudent.reasoning || 0}%</span>
            </div>
          </div>
        </div>
      )}
    </Card>
  )
}
