"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface InsightCardProps {
  icon: React.ReactNode
  title: string
  description: string
  type: "positive" | "warning" | "info" | "neutral"
  metric?: string
  delay?: number
}

export function InsightCard({ icon, title, description, type, metric, delay = 0 }: InsightCardProps) {
  const getTypeStyles = (type: string) => {
    switch (type) {
      case "positive":
        return {
          iconBg: "bg-green-100 text-green-600 dark:bg-green-900/20 dark:text-green-400",
          border: "border-green-200 dark:border-green-800",
          badge: "bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-300",
        }
      case "warning":
        return {
          iconBg: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
          border: "border-yellow-200 dark:border-yellow-800",
          badge: "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300",
        }
      case "info":
        return {
          iconBg: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
          border: "border-blue-200 dark:border-blue-800",
          badge: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
        }
      default:
        return {
          iconBg: "bg-muted text-muted-foreground",
          border: "border-border",
          badge: "bg-muted text-muted-foreground",
        }
    }
  }

  const styles = getTypeStyles(type)

  return (
    <Card
      className={cn(
        "p-6 hover:shadow-lg transition-all duration-300 hover:scale-105",
        styles.border,
        "animate-fade-in-up opacity-0",
      )}
      style={{
        animationDelay: `${delay}ms`,
        animationFillMode: "forwards",
      }}
    >
      <div className="flex items-start gap-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0", styles.iconBg)}>
          {icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-semibold text-foreground font-[family-name:var(--font-poppins)] leading-tight">
              {title}
            </h3>
            {metric && (
              <Badge variant="secondary" className={cn("text-xs", styles.badge)}>
                {metric}
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>
    </Card>
  )
}
