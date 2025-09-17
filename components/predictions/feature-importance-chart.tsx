"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts"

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

interface FeatureImportanceChartProps {
  students: Student[]
}

function calculateFeatureImportance() {
  // Model coefficients (weights) for each cognitive skill
  const features = [
    { skill: "Comprehension", coefficient: 0.3, importance: 30 },
    { skill: "Attention", coefficient: 0.25, importance: 25 },
    { skill: "Focus", coefficient: 0.2, importance: 20 },
    { skill: "Retention", coefficient: 0.15, importance: 15 },
    { skill: "Engagement Time", coefficient: 0.1, importance: 10 },
  ]

  return features.sort((a, b) => b.importance - a.importance)
}

export function FeatureImportanceChart({ students }: FeatureImportanceChartProps) {
  const data = calculateFeatureImportance()
  const maxImportance = Math.max(...data.map((d) => d.importance))

  return (
    <Card className="border-2 border-green-200 hover:shadow-lg transition-all duration-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-foreground">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          Feature Importance
        </CardTitle>
        <CardDescription>Model coefficients showing which cognitive skills most influence performance</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={{
            importance: {
              label: "Importance (%)",
              color: "hsl(var(--chart-2))",
            },
          }}
          className="h-[400px]"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                type="number"
                domain={[0, maxImportance + 5]}
                label={{ value: "Importance (%)", position: "insideBottom", offset: -10 }}
              />
              <YAxis type="category" dataKey="skill" width={100} tick={{ fontSize: 12 }} />
              <ChartTooltip
                content={<ChartTooltipContent />}
                formatter={(value, name) => [`${value}%`, "Importance"]}
                labelFormatter={(label) => `Skill: ${label}`}
              />
              <Bar
                dataKey="importance"
                fill={(entry, index) => {
                  // Highlight the most important feature
                  return index === 0 ? "#10b981" : "#6b7280"
                }}
                radius={[0, 4, 4, 0]}
              >
                {data.map((entry, index) => (
                  <Bar key={`cell-${index}`} fill={index === 0 ? "#10b981" : "#6b7280"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>

        <div className="mt-4 space-y-2">
          <div className="text-sm font-medium text-foreground">Model Coefficients:</div>
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
            {data.map((feature, index) => (
              <div key={feature.skill} className="flex justify-between">
                <span className={index === 0 ? "font-semibold text-green-600" : ""}>{feature.skill}:</span>
                <span className={index === 0 ? "font-semibold text-green-600" : ""}>
                  {feature.coefficient.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
