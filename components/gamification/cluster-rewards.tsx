"use client"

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

interface ClusterRewardsProps {
  students: Student[]
}

export function ClusterRewards({ students }: ClusterRewardsProps) {
  // Group students by cluster and calculate averages
  const clusterData = students.reduce(
    (acc, student) => {
      if (!acc[student.cluster]) {
        acc[student.cluster] = {
          students: [],
          totalScore: 0,
          totalEngagement: 0,
          avgCognitive: 0,
        }
      }

      acc[student.cluster].students.push(student)
      acc[student.cluster].totalScore += student.assessment_score
      acc[student.cluster].totalEngagement += student.engagement_time

      const cognitiveAvg =
        (student.attention +
          student.memory +
          student.retention +
          student.focus +
          student.comprehension +
          student.reasoning) /
        6
      acc[student.cluster].avgCognitive += cognitiveAvg

      return acc
    },
    {} as Record<number, any>,
  )

  // Calculate final averages and assign titles
  const clusters = Object.entries(clusterData)
    .map(([clusterId, data]) => {
      const count = data.students.length
      const avgScore = Math.round(data.totalScore / count)
      const avgEngagement = Math.round(data.totalEngagement / count)
      const avgCognitive = Math.round(data.avgCognitive / count)

      // Assign cluster titles based on performance
      let title, emoji, description, color
      if (avgScore >= 85) {
        title = "High Flyers"
        emoji = "✈️"
        description = "Exceptional performers leading the way"
        color = "from-blue-400 to-purple-500"
      } else if (avgScore >= 70) {
        title = "Steady Achievers"
        emoji = "🔑"
        description = "Consistent performers with solid foundation"
        color = "from-green-400 to-emerald-500"
      } else {
        title = "Rising Learners"
        emoji = "🌱"
        description = "Growing potential with room for improvement"
        color = "from-orange-400 to-red-500"
      }

      return {
        id: Number.parseInt(clusterId),
        title,
        emoji,
        description,
        color,
        count,
        avgScore,
        avgEngagement,
        avgCognitive,
        students: data.students,
      }
    })
    .sort((a, b) => b.avgScore - a.avgScore)

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Cluster Rewards</h2>
        <p className="text-muted-foreground">Group-level performance and achievements</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clusters.map((cluster, index) => (
          <div
            key={cluster.id}
            className="bg-card rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            {/* Cluster Header */}
            <div className="flex items-center gap-3 mb-4">
              <div
                className={`w-12 h-12 rounded-full bg-gradient-to-br ${cluster.color} flex items-center justify-center text-2xl`}
              >
                {cluster.emoji}
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground">{cluster.title}</h3>
                <p className="text-sm text-muted-foreground">Cluster {cluster.id}</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-muted-foreground mb-4">{cluster.description}</p>

            {/* Stats */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Students</span>
                <span className="font-semibold text-foreground">{cluster.count}</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Score</span>
                <span className="font-semibold text-foreground">{cluster.avgScore}%</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Cognitive</span>
                <span className="font-semibold text-foreground">{cluster.avgCognitive}%</span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Avg Engagement</span>
                <span className="font-semibold text-foreground">{cluster.avgEngagement}h</span>
              </div>
            </div>

            {/* Performance Badge */}
            <div className="mt-4 pt-4 border-t border-border">
              <div
                className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${cluster.color} text-white`}
              >
                {index === 0 && "🏆 Top Cluster"}
                {index === 1 && "🥈 Second Place"}
                {index === 2 && "🥉 Third Place"}
                {index > 2 && "📈 Growing Strong"}
              </div>
            </div>

            {/* Top Students Preview */}
            <div className="mt-4">
              <p className="text-xs text-muted-foreground mb-2">Top performers:</p>
              <div className="space-y-1">
                {cluster.students
                  .sort((a, b) => b.assessment_score - a.assessment_score)
                  .slice(0, 3)
                  .map((student, idx) => (
                    <div key={student.id} className="flex justify-between text-xs">
                      <span className="text-muted-foreground truncate">{student.name}</span>
                      <span className="text-foreground font-medium">{student.assessment_score}%</span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Overall Summary */}
      <div className="bg-card rounded-xl p-6 border border-border">
        <h3 className="text-lg font-semibold text-foreground mb-4">Cluster Performance Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {clusters.find((c) => c.title === "High Flyers")?.count || 0}
            </div>
            <div className="text-sm text-muted-foreground">High Flyers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {clusters.find((c) => c.title === "Steady Achievers")?.count || 0}
            </div>
            <div className="text-sm text-muted-foreground">Steady Achievers</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">
              {clusters.find((c) => c.title === "Rising Learners")?.count || 0}
            </div>
            <div className="text-sm text-muted-foreground">Rising Learners</div>
          </div>
        </div>
      </div>
    </div>
  )
}
