import client from './client'
import type { Task, CreateTaskForm, TaskStatus } from '@/types/models'

export async function fetchTasks(): Promise<Task[]> {
  const res = await client.get<Task[]>('/tasks')
  return res.data
}

export async function createTask(form: CreateTaskForm): Promise<Task> {
  const res = await client.post<Task>('/tasks', form)
  return res.data
}

export async function updateTask(id: number, patch: Partial<Task>): Promise<Task> {
  const res = await client.patch<Task>(`/tasks/${id}`, patch)
  return res.data
}

export async function changeTaskStatus(id: number, status: TaskStatus): Promise<Task> {
  return updateTask(id, { status })
}

export async function deleteTask(id: number): Promise<void> {
  await client.delete(`/tasks/${id}`)
}
