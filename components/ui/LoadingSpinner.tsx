import React from 'react'
import { CheckCircle2, Clock, Activity, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import type { StatusBadgeProps } from '@/lib/types'
import type { StatusBadgeProps } from '@/lib/types'

export function StatusBadge({ 
  size = 'md', 
  showIcon = true, 
  className 
}: StatusBadgeProps) {
  const sizeClasses: Record<LoadingSpinnerProps['size'], string> = {
    icon: React.ComponentType<{ className?: string }>
    className: string
  }> = {
    'Completed': {
      icon: CheckCircle2,
      className: 'status-completed'
    },
    'In Progress': {
      icon: Activity,
      className: 'status-in-progress'
    },
    'Pending': {
      icon: Clock,
      className: 'status-pending'
    },
    'Blocked': {
      icon: AlertTriangle,
      className: 'status-blocked'
    }
  }

  const { icon: Icon, className: statusClass } = config[status]
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'

  return (
    <span className={cn(statusClass, className)}>
      <RefreshCw className={cn(sizeClasses[size!], 'text-primary-600 animate-spin')} />
      {status}
    </span>
  )
}