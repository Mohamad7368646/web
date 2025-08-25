import React, { useState, useEffect } from 'react'
import { Star, Trophy, Gift, TrendingUp } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { useAuth } from '../context/AuthContext'

const PointsCard = () => {
  const { user } = useAuth()
  const [userPoints, setUserPoints] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.id) {
      fetchUserPoints()
    }
  }, [user])

  const fetchUserPoints = async () => {
    try {
      const response = await fetch(`/api/users/${user.id}/points`)
      if (response.ok) {
        const data = await response.json()
        setUserPoints(data.points)
      }
    } catch (error) {
      console.error('Error fetching user points:', error)
    } finally {
      setLoading(false)
    }
  }

  const getPointsLevel = (points) => {
    if (points >= 1000) return { level: 'Platinum', color: 'bg-purple-500', nextLevel: null, pointsToNext: 0 }
    if (points >= 500) return { level: 'Gold', color: 'bg-yellow-500', nextLevel: 'Platinum', pointsToNext: 1000 - points }
    if (points >= 200) return { level: 'Silver', color: 'bg-gray-400', nextLevel: 'Gold', pointsToNext: 500 - points }
    return { level: 'Bronze', color: 'bg-orange-500', nextLevel: 'Silver', pointsToNext: 200 - points }
  }

  const pointsLevel = getPointsLevel(userPoints)
  const progressPercentage = pointsLevel.nextLevel ? 
    ((userPoints - (userPoints - pointsLevel.pointsToNext)) / pointsLevel.pointsToNext) * 100 : 100

  const rewardTiers = [
    { points: 50, reward: '$5 Discount', icon: Gift },
    { points: 100, reward: 'Free Shipping', icon: TrendingUp },
    { points: 200, reward: '$20 Discount', icon: Gift },
    { points: 500, reward: '$50 Discount', icon: Star },
  ]

  if (loading) {
    return (
      <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-8 bg-gray-200 rounded w-1/3"></div>
            <div className="h-2 bg-gray-200 rounded"></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="shadow-lg border-0 bg-gradient-to-br from-yellow-50 to-orange-50">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            <span>Loyalty Points</span>
          </div>
          <Badge className={`${pointsLevel.color} text-white`}>
            {pointsLevel.level}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Points */}
        <div className="text-center">
          <div className="text-3xl font-bold text-yellow-600">{userPoints}</div>
          <div className="text-sm text-muted-foreground">Total Points</div>
        </div>

        {/* Progress to Next Level */}
        {pointsLevel.nextLevel && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress to {pointsLevel.nextLevel}</span>
              <span>{pointsLevel.pointsToNext} points to go</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        )}

        {/* How to Earn Points */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Earn Points</h4>
          <div className="text-xs text-muted-foreground space-y-1">
            <div className="flex justify-between">
              <span>• Complete a purchase</span>
              <span>1 point per $10</span>
            </div>
            <div className="flex justify-between">
              <span>• Write a review</span>
              <span>10 points</span>
            </div>
            <div className="flex justify-between">
              <span>• Refer a friend</span>
              <span>50 points</span>
            </div>
          </div>
        </div>

        {/* Available Rewards */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm">Available Rewards</h4>
          <div className="space-y-2">
            {rewardTiers.map((tier, index) => {
              const canRedeem = userPoints >= tier.points
              const Icon = tier.icon
              return (
                <div 
                  key={index}
                  className={`flex items-center justify-between p-2 rounded-lg border ${
                    canRedeem 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className={`h-4 w-4 ${canRedeem ? 'text-green-600' : 'text-gray-400'}`} />
                    <span className={`text-sm ${canRedeem ? 'text-green-800' : 'text-gray-600'}`}>
                      {tier.reward}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs ${canRedeem ? 'text-green-600' : 'text-gray-500'}`}>
                      {tier.points} pts
                    </span>
                    {canRedeem && (
                      <Button size="sm" variant="outline" className="h-6 text-xs">
                        Redeem
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Points History Link */}
        <Button variant="outline" className="w-full" size="sm">
          View Points History
        </Button>
      </CardContent>
    </Card>
  )
}

export default PointsCard

