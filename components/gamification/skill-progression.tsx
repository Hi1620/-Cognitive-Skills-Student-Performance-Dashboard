"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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

interface SkillProgressionProps {
  students: Student[]
}

export function SkillProgression({ students }: SkillProgressionProps) {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(students[0] || null)

  const skills = [
    { key: "attention", name: "Attention", icon: "🎯" },
    { key: "comprehension", name: "Comprehension", icon: "🧠" },
    { key: "focus", name: "Focus", icon: "🔍" },
    { key: "retention", name: "Retention", icon: "💾" },
  ]

  const getSkillColor = (value: number) => {
    if (value >= 80) return "bg-green-500"
    if (value >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getSkillStatus = (value: number) => {
    if (value >= 80) return { text: "Strong", color: "text-green-600" }
    if (value >= 60) return { text: "Average", color: "text-yellow-600" }
    return { text: "Needs Improvement", color: "text-red-600" }
  }

  if (!selectedStudent) {
    return (
      <div className="bg-card rounded-xl p-6 border border-border">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Skill Progression</h2>
        <p className="text-muted-foreground">No students available</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Skill Progression</h2>
        <p className="text-muted-foreground">Track individual student progress across cognitive skills</p>
      </div>

      <div className="bg-card rounded-xl p-6 border border-border">
        {/* Student Selector */}
        <div className="mb-6">
          <label className="text-sm font-medium text-foreground mb-2 block">Select Student</label>
          <Select
            value={selectedStudent.id.toString()}
            onValueChange={(value) => {
              const student = students.find((s) => s.id.toString() === value)
              setSelectedStudent(student || null)
            }}
          >
            <SelectTrigger className="w-full max-w-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {students.map((student) => (
                <SelectItem key={student.id} value={student.id.toString()}>
                  {student.name} ({student.class})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Student Info Header */}
        <div className="mb-6 p-4 bg-muted/30 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{selectedStudent.name}</h3>
              <p className="text-sm text-muted-foreground">
                Class {selectedStudent.class} • Assessment Score: {selectedStudent.assessment_score}%
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-foreground">{selectedStudent.assessment_score}%</div>
              <div className="text-xs text-muted-foreground">Overall Score</div>
            </div>
          </div>
        </div>

        {/* Skill Progress Bars */}
        <div className="space-y-6">
          {skills.map((skill) => {
            const value = selectedStudent[skill.key as keyof Student] as number
            const status = getSkillStatus(value)

            return (
              <div key={skill.key} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{skill.icon}</span>
                    <span className="font-medium text-foreground">{skill.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">{value}%</span>
                    <span className={`text-xs font-medium ${status.color}`}>{status.text}</span>
                  </div>
                </div>

                <div className="relative">
                  <Progress value={value} className="h-3 bg-muted" />
                  <div
                    className={`absolute top-0 left-0 h-3 rounded-full transition-all duration-500 ${getSkillColor(value)}`}
                    style={{ width: `${value}%` }}
                  />
                </div>

                {/* Skill benchmarks */}
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0%</span>
                  <span className="text-red-500">Needs Improvement (0-59%)</span>
                  <span className="text-yellow-500">Average (60-79%)</span>
                  <span className="text-green-500">Strong (80-100%)</span>
                  <span>100%</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <div className="mt-6 pt-6 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-green-600">
                {skills.filter((skill) => (selectedStudent[skill.key as keyof Student] as number) >= 80).length}
              </div>
              <div className="text-xs text-muted-foreground">Strong Skills</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-yellow-600">
                {
                  skills.filter((skill) => {
                    const val = selectedStudent[skill.key as keyof Student] as number
                    return val >= 60 && val < 80
                  }).length
                }
              </div>
              <div className="text-xs text-muted-foreground">Average Skills</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-red-600">
                {skills.filter((skill) => (selectedStudent[skill.key as keyof Student] as number) < 60).length}
              </div>
              <div className="text-xs text-muted-foreground">Needs Improvement</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
