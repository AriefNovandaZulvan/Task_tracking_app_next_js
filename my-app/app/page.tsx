"use client"

import { useState } from 'react'
import { Summary } from './components/Summary'
import { TaskList } from './components/TaskList'

export type Task = {
  id: string
  title: string
  description: string
  startTime: string
  dueDate: string
  reminder: string
  progress: 'start' | 'progress' | 'done'
  notes: string
  endedDate: string | null
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [activeMenu, setActiveMenu] = useState<'summary' | 'tasks'>('summary')

  const addTask = (newTask: Omit<Task, 'id'>) => {
    const taskId = Date.now().toString()
    setTasks(prev => [...prev, { ...newTask, id: taskId }])
  }

  return (
    <div className="flex min-h-screen">
      <nav className="w-64 bg-gray-100 p-4 dark:bg-gray-800">
        <h1 className="mb-4 text-xl font-bold dark:text-white">Task Tracker</h1>
        <ul className="space-y-2">
          <li>
            <button
              onClick={() => setActiveMenu('summary')}
              className={`w-full text-left rounded p-2 ${activeMenu === 'summary' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white'}`}
            >
              Summary
            </button>
          </li>
          <li>
            <button
              onClick={() => setActiveMenu('tasks')}
              className={`w-full text-left rounded p-2 ${activeMenu === 'tasks' ? 'bg-blue-500 text-white' : 'hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-white'}`}
            >
              Tasks
            </button>
          </li>
        </ul>
      </nav>

      <main className="flex-1 p-8">
        {activeMenu === 'summary' && <Summary tasks={tasks} />}
        {activeMenu === 'tasks' && <TaskList tasks={tasks} onAddTask={addTask} />}
      </main>
    </div>
  )
}
