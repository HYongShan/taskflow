import { useState, useEffect } from 'react'
import axios from 'axios'

interface Task {
  id: number
  title: string
  status: string
}

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/tasks')
      .then(res => setTasks(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p>加载中...</p>

  return (
    <div>
      <h2>我的任务</h2>
      {tasks.length === 0 ? (
        <p>暂无任务，去创建一个吧！</p>
      ) : (
        <ul className="task-list">
          {tasks.map(task => (
            <li key={task.id}>
              {task.title} — <span className={`status-${task.status}`}>{task.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}