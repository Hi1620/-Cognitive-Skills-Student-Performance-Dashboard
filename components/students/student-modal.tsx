"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from "recharts"
import { ProgressBar } from "./progress-bar"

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

interface StudentModalProps {
  student: StudentData | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function StudentModal({ student, open, onOpenChange }: StudentModalProps) {
  if (!student) return null

  const radarData = [
    { skill: "Comprehension", value: student.comprehension, fullMark: 100 },
    { skill: "Attention", value: student.attention, fullMark: 100 },
    { skill: "Focus", value: student.focus, fullMark: 100 },
    { skill: "Retention", value: student.retention, fullMark: 100 },
    { skill: "Assessment", value: student.assessment_score, fullMark: 100 },
  ]

  const getPerformanceLevel = (score: number) => {
    if (score >= 90) return { label: "Excellent", variant: "default" as const }
    if (score >= 80) return { label: "Good", variant: "secondary" as const }
    if (score >= 70) return { label: "Average", variant: "outline" as const }
    return { label: "Needs Improvement", variant: "destructive" as const }
  }

  const performanceLevel = getPerformanceLevel(student.assessment_score)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="font-[family-name:var(--font-poppins)]">{student.name}</span>
            <Badge variant={performanceLevel.variant}>{performanceLevel.label}</Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Student Info */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-muted/30 rounded-lg">
            <div>
              <p className="text-sm text-muted-foreground">Class</p>
              <p className="font-medium">{student.class}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Student ID</p>
              <p className="font-medium">#{student.student_id}</p>
            </div>
          </div>

          {/* Radar Chart */}
          <div>
            <h4 className="font-semibold mb-4 font-[family-name:var(--font-poppins)]">Cognitive Skills Profile</h4>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="skill" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <PolarRadiusAxis
                    angle={90}
                    domain={[0, 100]}
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
                  />
                  <Radar
                    name={student.name}
                    dataKey="value"
                    stroke="hsl(var(--chart-1))"
                    fill="hsl(var(--chart-1))"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Metrics */}
          <div>
            <h4 className="font-semibold mb-4 font-[family-name:var(--font-poppins)]">Detailed Metrics</h4>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Comprehension</span>
                  <span className="text-sm text-muted-foreground">{student.comprehension}%</span>
                </div>
                <ProgressBar value={student.comprehension} showValue={false} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Attention</span>
                  <span className="text-sm text-muted-foreground">{student.attention}%</span>
                </div>
                <ProgressBar value={student.attention} showValue={false} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Focus</span>
                  <span className="text-sm text-muted-foreground">{student.focus}%</span>
                </div>
                <ProgressBar value={student.focus} showValue={false} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Retention</span>
                  <span className="text-sm text-muted-foreground">{student.retention}%</span>
                </div>
                <ProgressBar value={student.retention} showValue={false} />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Assessment Score</span>
                  <span className="text-sm text-muted-foreground">{student.assessment_score}%</span>
                </div>
                <ProgressBar value={student.assessment_score} showValue={false} />
              </div>

              <div className="flex justify-between items-center p-3 bg-muted/30 rounded-lg">
                <span className="text-sm font-medium">Engagement Time</span>
                <span className="font-semibold">{student.engagement_time} minutes</span>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
