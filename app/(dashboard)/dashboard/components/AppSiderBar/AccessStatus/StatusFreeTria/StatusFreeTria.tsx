import { Badge } from '@/components/ui/badge'
import React from 'react'

export default function StatusFreeTria() {
  return (
    <div className="p-4 border bg-purple-600/20 border-white rounded-md">
      
        <h3 className="font-semibold text-2xl mb-2 text-center">
        🚀 Free trial available
        </h3>
        <Badge variant="outline" className="w-full py-1 bg-blue-900">1 Free Interview</Badge>
        <p className="text-xs mt-2">
Create a free interviews with AI
        </p>

      
    </div>
  )
}
