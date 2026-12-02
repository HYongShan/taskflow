import { useState, useEffect, FormEvent } from 'react'
import {
  fetchTasks,
  createTask,
  changeTaskStatus,
  deleteTask,
} from '../api/tasks'
import type { Task, TaskStatus } from '../types/models'

const STATUS_LABEL: Record<TaskStatus, string> = {
  todo: '待办',
  doing: '进行中',
  done: '已完成',
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [title, setTitle] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const load = async () => {
    try {
      setTasks(await fetchTasks())
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed || submitting) return

    setSubmitting(true)
    try {
      const created = await createTask({ title: trimmed })
      setTasks((prev) => [created, ...prev])
      setTitle('')
    } catch (err) {
      console.error(err)
      alert('创建失败，请看控制台')
    } finally {
      setSubmitting(false)
    }
  }

  const handleToggle = async (task: Task) => {
    const next: TaskStatus = task.status === 'done' ? 'todo' : 'done'
    try {
      const updated = await changeTaskStatus(task.id, next)
      setTasks((prev) => prev.map((t) => (t.id === updated.id ? updated : t)))
    } catch (err) {
      console.error(err)
    }
  }

  const handleDelete = async (task: Task) => {
    if (!window.confirm(`删除任务「${task.title}」？`)) return
    try {
      await deleteTask(task.id)
      setTasks((prev) => prev.filter((t) => t.id !== task.id))
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <p>加载中...</p>

  return (
    <section>
      <h2>我的任务</h2>

      <form onSubmit={handleCreate} className="task-form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="输入新任务标题，回车创建"
          maxLength={255}
        />
        <button type="submit" disabled={submitting || !title.trim()}>
          添加
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">暂无任务，去创建一个吧！</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={`task-item status-${task.status}`}>
              <label className="task-main">
                <input
                  type="checkbox"
                  checked={task.status === 'done'}
                  onChange={() => handleToggle(task)}
                />
                <span className="task-title">{task.title}</span>
                <span className="task-status">{STATUS_LABEL[task.status]}</span>
              </label>
              <button className="task-del" onClick={() => handleDelete(task)}>
                删除
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
