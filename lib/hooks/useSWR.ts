'use client'

import useSWR from 'swr'
import { supabase } from '@/lib/supabase/client'
import type { VehicleType, LocationType, TeamMemberType, TaskType } from '@/lib/types'
import type { UseApiReturn } from '@/lib/types'

// Generic fetcher function
async function fetcher<T>(
  table: string,
  select: string = '*',
  orderBy?: { column: string; ascending?: boolean }
): Promise<T[]> {
  let query = supabase.from(table).select(select)
  
  if (orderBy) {
    query = query.order(orderBy.column, { ascending: orderBy.ascending ?? true })
  }
  
  const { data, error } = await query
  
  if (error) {
    throw new Error(`Failed to fetch ${table}: ${error.message}`)
  }
  
  return data || []
}

// Vehicles hook
export function useVehiclesSWR(): UseApiReturn<VehicleType[]> {
  return useSWR<VehicleType[]>(
    'vehicles',
    () => fetcher<VehicleType>('vehicles', '*', { column: 'day', ascending: true }),
    {
      revalidateOnFocus: false,
      refreshInterval: 30000,
    }
  )
}

// Locations hook
export function useLocationsSWR(): UseApiReturn<LocationType[]> {
  return useSWR<LocationType[]>(
    'locations',
    () => fetcher<LocationType>('locations'),
    {
      revalidateOnFocus: false,
      refreshInterval: 60000,
    }
  )
}

// Team members hook
export function useTeamMembersSWR(): UseApiReturn<TeamMemberType[]> {
  return useSWR<TeamMemberType[]>(
    'team_members',
    () => fetcher<TeamMemberType>('team_members', '*', { column: 'name', ascending: true }),
    {
      revalidateOnFocus: false,
      refreshInterval: 60000,
    }
  )
}

// Tasks hook
export function useTasksSWR(): UseApiReturn<TaskType[]> {
  return useSWR<TaskType[]>(
    'tasks',
    () => fetcher<TaskType>('tasks', '*', { column: 'created_at', ascending: false }),
    {
      revalidateOnFocus: false,
      refreshInterval: 15000,
    }
  )
}