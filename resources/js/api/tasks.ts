import client from './client'
import type { CreateTaskForm, Task, TaskStatus } from '../types/models'

export const fetchTasks = (): Promise<Task[]> =>
  client.get<Task[]>('/tasks').then((res) => res.data)

export const createTask = (data: CreateTaskForm): Promise<Task> =>
  client.post<Task>('/tasks', data).then((res) => res.data)

export const updateTask = (
  id: number,
  data: Partial<CreateTaskForm> & { status?: TaskStatus },
): Promise<Task> =>
  client.patch<Task>(`/tasks/${id}`, data).then((res) => res.data)

export const changeTaskStatus = (id: number, status: TaskStatus): Promise<Task> =>
  client.patch<Task>(`/tasks/${id}`, { status }).then((res) => res.data)

export const deleteTask = (id: number): Promise<void> =>
  client.delete(`/tasks/${id}`).then(() => undefined)
