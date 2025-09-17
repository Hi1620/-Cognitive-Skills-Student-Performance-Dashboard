"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Calculator, RotateCcw } from "lucide-react"
import { Button } from "@/components/ui/button"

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

interface WhatIfSimulatorProps {
  students: Student[]
}

export function WhatIfSimulator({ students }: WhatIfSimulatorProps) {
  // Initialize with average values from the dataset
  const getAverageValues = () => {
    if (students.length === 0) {
      return {
        comprehension: 75,
        attention: 75,
        focus: 75,
        retention: 75,
        engagement_time: 75,
      }
    }

    return {
      comprehension: Math.round(students.reduce((sum, s) => sum + s.comprehension, 0) / students.length),
      attention: Math.round(students.reduce((sum, s) => sum + s.attention, 0) / students.length),
      focus: Math.round(students.reduce((sum, s) => sum + s.focus, 0) / students.length),
      retention: Math.round(students.reduce((sum, s) => sum + s.retention, 0) / students.length),
      engagement_time: Math.round(students.reduce((sum, s) => sum + s.engagement_time, 0) / students.length),
    }
  }

  const [values, setValues] = useState(getAverageValues())

  // Calculate predicted score using the same model as other components
  const calculatePrediction = () => {
    const predicted =
      values.comprehension * 0.3 +
      values.attention * 0.25 +
      values.focus * 0.2 +
      values.retention * 0.15 +
      values.engagement_time * 0.1
    return Math.max(0, Math.min(100, Math.round(predicted)))
  }

  const predictedScore = calculatePrediction()

  const getScoreColor = (score: number) => {
    if (score >= 85) return "bg-green-500"
    if (score >= 70) return "bg-blue-500"
    if (score >= 60) return "bg-yellow-500"
    return "bg-red-500"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 85) return "Excellent"
    if (score >= 70) return "Good"
    if (score >= 60) return "Average"
    return "Needs Improvement"
  }

  const resetToAverages = () => {
    setValues(getAverageValues())
  }

  const skills = [
    {
      key: "comprehension" as keyof typeof values,
      label: "Comprehension",
      weight: "30%",
      color: "bg-blue-100 text-blue-800",
    },
    {
      key: "attention" as keyof typeof values,
      label: "Attention",
      weight: "25%",
      color: "bg-green-100 text-green-800",
    },
    {
      key: "focus" as keyof typeof values,
      label: "Focus",
      weight: "20%",
      color: "bg-purple-100 text-purple-800",
    },
    {
      key: "retention" as keyof typeof values,
      label: "Retention",
      weight: "15%",
      color: "bg-orange-100 text-orange-800",
    },
    {
      key: "engagement_time" as keyof typeof values,
      label: "Engagement Time",
      weight: "10%",
      color: "bg-pink-100 text-pink-800",
    },
  ]

  return (
    <Card className="border-2 border-indigo-200 hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-foreground">
              <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
              What-If Simulator
            </CardTitle>
            <CardDescription>Adjust cognitive skills to see predicted assessment scores in real-time</CardDescription>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={resetToAverages}
            className="flex items-center gap-2 bg-transparent"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Predicted Score Display */}
        <div className="text-center p-6 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Calculator className="h-5 w-5 text-indigo-600" />
            <span className="text-sm font-medium text-indigo-800">Predicted Assessment Score</span>
          </div>
          <div className="text-4xl font-bold text-foreground mb-2">{predictedScore}</div>
          <Badge className={`${getScoreColor(predictedScore)} text-white`}>{getScoreLabel(predictedScore)}</Badge>
        </div>

        {/* Skill Sliders */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground mb-3">Adjust Cognitive Skills:</h4>
          {skills.map((skill) => (
            <div key={skill.key} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-foreground">{skill.label}</span>
                  <Badge variant="secondary" className={skill.color}>
                    {skill.weight}
                  </Badge>
                </div>
                <span className="text-sm font-bold text-foreground min-w-[3rem] text-right">{values[skill.key]}</span>
              </div>
              <Slider
                value={[values[skill.key]]}
                onValueChange={(newValue) => setValues((prev) => ({ ...prev, [skill.key]: newValue[0] }))}
                max={100}
                min={0}
                step={1}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {/* Model Information */}
        <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-semibold text-gray-800">Model Formula</span>
          </div>
          <p className="text-xs text-gray-600 font-mono">
            Score = (Comprehension × 0.30) + (Attention × 0.25) + (Focus × 0.20) + (Retention × 0.15) + (Engagement ×
            0.10)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
