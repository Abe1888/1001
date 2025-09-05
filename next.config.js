import React from 'react'
import { CheckCircle2, Clock, Activity, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { StatusBadgeProps } from '@/lib/types'

export function StatusBadge({ 
  status, 
  size = 'md', 
  showIcon = true, 
  className 
}: StatusBadgeProps) {
  // Mapping of status to icon and class
  const config: Record<StatusBadgeProps['status'], {
    icon: React.ComponentType<{ className?: string }>
    className: string
  }> = {
    'Completed': { icon: CheckCircle2, className: 'status-completed' },
    'In Progress': { icon: Activity, className: 'status-in-progress' },
    'Pending': { icon: Clock, className: 'status-pending' },
    'Blocked': { icon: AlertTriangle, className: 'status-blocked' }
  }

  const { icon: Icon, className: statusClass } = config[status]

  // Determine icon size based on badge size
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'

  return (
    <span className={cn(statusClass, className)}>
      {showIcon && <Icon className={cn(iconSize, 'mr-1')} />}
      {status}
    </span>
  )
}
