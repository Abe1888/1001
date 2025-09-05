// Core type definitions for the GPS Installation Management System
export interface VehicleType {
  id: string
  type: string
  location: string
  day: number
  time_slot: string
  status: 'Pending' | 'In Progress' | 'Completed'
  gps_required: number
  fuel_sensors: number
  fuel_tanks: number
  created_at?: string
  updated_at?: string
}

export interface LocationType {
  name: string
  duration: string
  vehicles: number
  gps_devices: number
  fuel_sensors: number
  created_at?: string
}

export interface TeamMemberType {
  id: string
  name: string
  role: string
  specializations: string[]
  completion_rate: number
  average_task_time: number
  quality_score: number
  created_at?: string
}

export interface TaskType {
  id: string
  vehicle_id: string
  name: string
  description?: string
  status: 'Pending' | 'In Progress' | 'Completed' | 'Blocked'
  assigned_to: string
  priority: 'High' | 'Medium' | 'Low'
  estimated_duration?: number
  start_date?: string
  end_date?: string
  duration_days?: number
  notes?: string
  tags?: string[]
  created_at?: string
  updated_at?: string
}

export interface ProjectSettingsType {
  id: string
  project_start_date: string
  created_at?: string
  updated_at?: string
}

export interface CommentType {
  id: string
  task_id: string
  text: string
  author: string
  created_at: string
}

// API Response types
export interface ApiResponse<T> {
  data: T | null
  error: string | null
  isLoading: boolean
}

// Filter types
export interface VehicleFilters {
  location?: string
  status?: string
  day?: number
  search?: string
}

export interface TaskFilters {
  vehicleId?: string
  assignedTo?: string
  status?: string
  priority?: string
  search?: string
}

// Statistics types
export interface VehicleStats {
  total: number
  completed: number
  inProgress: number
  pending: number
  totalGpsDevices: number
  totalFuelSensors: number
  locationBreakdown: Record<string, {
    total: number
    completed: number
    inProgress: number
    pending: number
  }>
}

export interface TaskStats {
  total: number
  completed: number
  inProgress: number
  pending: number
  blocked: number
  highPriority: number
  mediumPriority: number
  lowPriority: number
  assigneeBreakdown: Record<string, {
    total: number
    completed: number
    inProgress: number
    pending: number
    blocked: number
  }>
}

export interface LocationStats extends LocationType {
  actualVehicles: number
  completed: number
  inProgress: number
  pending: number
  progress: number
}

export interface TeamMemberStats extends TeamMemberType {
  taskStats: {
    total: number
    completed: number
    inProgress: number
    pending: number
    blocked: number
    completionRate: number
  }
}

export interface ProjectStats {
  settings: ProjectSettingsType | null
  vehicles: VehicleStats
  tasks: TaskStats
  teamMemberCount: number
  projectProgress: number
  startDate: string
}

// Form data types
export interface VehicleCreateData {
  id: string
  type: string
  location: string
  day: number
  time_slot: string
  gps_required: number
  fuel_sensors: number
  fuel_tanks: number
}

export interface VehicleUpdateData {
  type?: string
  location?: string
  day?: number
  time_slot?: string
  status?: VehicleType['status']
  gps_required?: number
  fuel_sensors?: number
  fuel_tanks?: number
}

export interface TaskCreateData {
  vehicle_id: string
  name: string
  description?: string
  assigned_to: string
  priority: 'High' | 'Medium' | 'Low'
  estimated_duration?: number
  start_date?: string
  end_date?: string
  duration_days?: number
  notes?: string
  tags?: string[]
}

export interface TaskUpdateData {
  name?: string
  description?: string
  status?: TaskType['status']
  assigned_to?: string
  priority?: 'High' | 'Medium' | 'Low'
  estimated_duration?: number
  start_date?: string
  end_date?: string
  duration_days?: number
  notes?: string
  tags?: string[]
}

export interface TeamMemberCreateData {
  id: string
  name: string
  role: string
  specializations: string[]
  completion_rate?: number
  average_task_time?: number
  quality_score?: number
}

export interface TeamMemberUpdateData {
  name?: string
  role?: string
  specializations?: string[]
  completion_rate?: number
  average_task_time?: number
  quality_score?: number
}

export interface LocationCreateData {
  name: string
  duration: string
  vehicles: number
  gps_devices: number
  fuel_sensors: number
}

export interface LocationUpdateData {
  duration?: string
  vehicles?: number
  gps_devices?: number
  fuel_sensors?: number
}

export interface CommentCreateData {
  task_id: string
  text: string
  author: string
}

// Component prop types
export interface StatusBadgeProps {
  status: 'Pending' | 'In Progress' | 'Completed' | 'Blocked'
  size?: 'sm' | 'md'
  showIcon?: boolean
  className?: string
}

export interface PriorityBadgeProps {
  priority: 'High' | 'Medium' | 'Low'
  size?: 'sm' | 'md'
  showIcon?: boolean
  className?: string
}

export interface DataTableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  render?: (value: any, item: T) => React.ReactNode
  width?: string
}

export interface DataTableProps<T> {
  data: T[]
  columns: DataTableColumn<T>[]
  loading?: boolean
  error?: string
  searchable?: boolean
  filterable?: boolean
  onRefresh?: () => void
  emptyMessage?: string
  className?: string
}

// Hook return types
export interface UseApiReturn<T> {
  data: T | undefined
  error: any
  isLoading: boolean
  mutate: (data?: T | Promise<T>, shouldRevalidate?: boolean) => Promise<T | undefined>
}

// Utility types
export type SortOrder = 'asc' | 'desc'
export type SortField = string
export type FilterValue = string | number | boolean | null | undefined

// Error types
export interface ApiError {
  message: string
  code?: string
  details?: any
}

// Performance monitoring types
export interface PerformanceMetric {
  name: string
  value: number
  unit: string
  status: 'good' | 'warning' | 'poor'
  description: string
}

export interface ResourceUsage {
  memory: number
  timing: {
    domContentLoaded: number
    loadComplete: number
    firstPaint: number
    firstContentfulPaint: number
  }
}

// Validation types
export interface ValidationResult {
  category: string
  type: 'success' | 'warning' | 'error' | 'info'
  message: string
  details?: string
  count?: number
  items?: string[]
}

// Test types
export interface TestResult {
  name: string
  status: 'pending' | 'running' | 'passed' | 'failed'
  message: string
  duration?: number
  error?: string
}

export interface TestSuite {
  name: string
  description: string
  tests: TestResult[]
}

// Accessibility types
export interface AccessibilityIssue {
  type: 'error' | 'warning' | 'info'
  category: string
  message: string
  element?: string
  suggestion: string
}

// Health check types
export interface HealthCheckResult {
  component: string
  status: 'healthy' | 'warning' | 'error'
  message: string
  details?: string
  responseTime?: number
}