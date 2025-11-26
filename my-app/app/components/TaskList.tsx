"use client"

import { useState } from 'react'
import { Task } from '../../app/page'

interface TaskListProps {
  onAddTask: (newTask: Omit<Task, 'id'>) => void
  tasks: Task[]
}

export function TaskList({ onAddTask, tasks }: TaskListProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [startTime, setStartTime] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [reminder, setReminder] = useState('')
  const [progress, setProgress] = useState<'start' | 'progress' | 'done'>('start')
  const [notes, setNotes] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAddTask({
      title,
      description,
      startTime,
      dueDate,
      reminder,
      progress,
      notes,
      endedDate: null
    })
    // Reset form
    setTitle('')
    setDescription('')
    setStartTime('')
    setDueDate('')
    setReminder('')
    setProgress('start')
    setNotes('')
  }

  return (
    <div>
      <h2>Task List</h2>
      
      {/* Task Creation Form */}
      <form onSubmit={handleSubmit} className="space-y-4 mb-8">
        <div>
          <label className="block">Title</label>
          <input 
            type="text" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-2 border rounded"
            required 
          />
        </div>
        <div>
          <label className="block">Description</label>
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block">Start Time</label>
          <input 
            type="datetime-local" 
            value={startTime} 
            onChange={(e) => setStartTime(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block">Due Date</label>
          <input 
            type="datetime-local" 
            value={dueDate} 
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
        <div>
          <label className="block">Reminder</label>
          <select 
            value={reminder} 
            onChange={(e) => setReminder(e.target.value)}
            className="w-full p-2 border rounded"
          >
            <option value="1">Every 1 day</option>
            <option value="2">Every 2 days</option>
            <option value="any">Any day</option>
          </select>
        </div>
        <div>
          <label className="block">Progress</label>
          <select 
            value={progress} 
            onChange={(e) => setProgress(e.target.value as 'start' | 'progress' | 'done')}
            className="w-full p-2 border rounded"
          >
            <option value="start">Start</option>
            <option value="progress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
        <div>
          <label className="block">Notes</label>
          <textarea 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-2 border rounded"
          />
        </div>
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded">
          Add Task
        </button>
      </form>

      {/* Task List Display */}
      <div className="space-y-4">
        {tasks.map(task => (
          <div key={task.id} className="p-4 border rounded">
            <div className="font-bold">{task.title}</div>
            <div>{task.description}</div>
            <div>Start: {new Date(task.startTime).toLocaleString()}</div>
            <div>Due: {new Date(task.dueDate).toLocaleString()}</div>
            <div>Reminder: {task.reminder}</div>
            <div>Progress: {task.progress}</div>
            <div>Ended Date: {task.endedDate || 'Not set'}</div>
            <div>Notes: {task.notes}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
