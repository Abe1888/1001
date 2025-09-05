  static async bulkUpdateTaskStatus(taskIds: string[], status: TaskType['status']): Promise<TaskType[]> {
export const teamMemberManager = new DataManager<TeamMemberType>('team_members')
import type { StatusBadgeProps } from '@/lib/types'
import type { StatusBadgeProps } from '@/lib/types'

export function StatusBadge({ 
  static async createStandardTasksForVehicle(vehicleId: string, assignedTo: string): Promise<TaskType[]> {
  status, 
  showIcon = true, 
  className 
}: StatusBadgeProps) {
  const config: Record<StatusBadgeProps['status'], {
    icon: React.ComponentType<{ className?: string }>
    className: string
  }> = {
    'Completed': {
      icon: CheckCircle2,
    const createdTasks: TaskType[] = []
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
export class LocationManager extends DataManager<LocationType> {
      className: 'status-blocked'
    }
  }

  const { icon: Icon, className: statusClass } = config[status]
  const iconSize = size === 'sm' ? 'w-3 h-3' : 'w-4 h-4'

  return (
    <span className={cn(statusClass, className)}>
      {showIcon && <Icon className={cn(iconSize, 'mr-1')} />}
      {status}
    </span>
  )
}