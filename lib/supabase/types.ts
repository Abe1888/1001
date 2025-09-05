import type {
  VehicleType,
  LocationType,
  TeamMemberType,
  TaskType,
  ProjectSettingsType,
  CommentType
} from '@/lib/types'

export interface Database {
  public: {
    Tables: {
      vehicles: {
        Row: VehicleType
        Insert: Omit<VehicleType, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<VehicleType, 'id'>>
      }
      locations: {
        Row: LocationType
        Insert: Omit<LocationType, 'created_at'>
        Update: Partial<LocationType>
      }
      team_members: {
        Row: TeamMemberType
        Insert: Omit<TeamMemberType, 'created_at'>
        Update: Partial<TeamMemberType>
      }
      tasks: {
        Row: TaskType
        Insert: Omit<TaskType, 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Omit<TaskType, 'id'>>
      }
      project_settings: {
        Row: ProjectSettingsType
        Insert: Omit<ProjectSettingsType, 'created_at' | 'updated_at'>
        Update: Partial<Omit<ProjectSettingsType, 'id'>>
      }
      comments: {
        Row: CommentType
        Insert: Omit<CommentType, 'id' | 'created_at'>
        Update: Partial<Omit<CommentType, 'id'>>
      }
    }
  }
}

// Re-export types for backward compatibility
export type Vehicle = VehicleType
export type Location = LocationType
export type TeamMember = TeamMemberType
export type Task = TaskType
export type ProjectSettings = ProjectSettingsType
export type Comment = CommentType