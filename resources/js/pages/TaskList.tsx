import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import {
  fetchTasks,
  createTask,
  updateTask,
  changeTaskStatus,
  deleteTask,
} from '../api/tasks'
import type { CreateTaskForm, Task, TaskPriority, TaskStatus } from '../types/models'

const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: '待办',
  doing: '进行中',
  done: '已完成',
}

const PRIORITY_LABEL: Record<TaskPriority, string> = {
  low: '低',
  medium: '中',
  high: '高',
}

const emptyForm: CreateTaskForm = {
  title: '',
  description: '',
  priority: 'medium',
  due_date: '',
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState<CreateTaskForm>(emptyForm)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const refresh = async () => {
    const data = await fetchTasks()
    setTasks(data)
  }

  useEffect(() => {
    refresh()
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const handleChange = (field: keyof CreateTaskForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (!form.title.trim() || submitting) return

    const payload: CreateTaskForm = {
      title: form.title.trim(),
      description: form.description?.trim() || null,
      priority: form.priority,
      due_date: form.due_date || null,
    }

    setSubmitting(true)
    try {
      if (editingId !== null) {
        await updateTask(editingId, payload)
      } else {
        await createTask(payload)
      }
      resetForm()
      await refresh()
    } catch (err) {
      console.error(err)
    } finally {
      setSubmitting(false)
    }
  }

  const startEdit = (task: Task) => {
    setEditingId(task.id)
    setForm({
      title: task.title,
      description: task.description ?? '',
      priority: task.priority,
      due_date: task.due_date ? task.due_date.slice(0, 10) : '',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleToggleStatus = async (task: Task) => {
    const nextStatus: TaskStatus = task.status === 'done' ? 'todo' : 'done'
    try {
      await changeTaskStatus(task.id, nextStatus)
      await refresh()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (task: Task) => {
    if (!window.confirm(`确定删除任务「${task.title}」吗？`)) return
    try {
      await deleteTask(task.id)
      if (editingId === task.id) {
        resetForm()
      }
      await refresh()
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) {
    return <p>加载中...</p>
  }

  return (
    <div>
      <h2>我的任务</h2>

      <form className="task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="任务标题"
          value={form.title}
          onChange={(event) => handleChange('title', event.target.value)}
        />

        <textarea
          placeholder="描述（可选）"
          rows={3}
          value={form.description ?? ''}
          onChange={(event) => handleChange('description', event.target.value)}
        />

        <select
          value={form.priority}
          onChange={(event) => handleChange('priority', event.target.value)}
        >
          <option value="low">低优先级</option>
          <option value="medium">中优先级</option>
          <option value="high">高优先级</option>
        </select>

        <input
          type="date"
          value={form.due_date ?? ''}
          onChange={(event) => handleChange('due_date', event.target.value)}
        />

        <button type="submit" disabled={submitting}>
          {editingId !== null ? '保存修改' : '创建任务'}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            取消编辑
          </button>
        )}
      </form>

      {tasks.length === 0 ? (
        <p>暂无任务，去创建一个吧！</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.status === 'done' ? 'is-done' : ''}>
              <label className="task-main">
                <input
                  type="checkbox"
                  checked={task.status === 'done'}
                  onChange={() => handleToggleStatus(task)}
                />
                <span className="task-title">{task.title}</span>
              </label>

              {task.description && <p className="task-desc">{task.description}</p>}

              <div className="task-meta">
                <span className={`badge priority-${task.priority}`}>
                  {PRIORITY_LABEL[task.priority]}
                </span>
                <span className={`badge status-${task.status}`}>
                  {STATUS_LABEL[task.status]}
                </span>
                {task.due_date && (
                  <span className="task-due">截止 {task.due_date.slice(0, 10)}</span>
                )}
              </div>

              <div className="task-actions">
                <button type="button" onClick={() => startEdit(task)}>
                  编辑
                </button>
                <button type="button" onClick={() => handleDelete(task)}>
                  删除
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
