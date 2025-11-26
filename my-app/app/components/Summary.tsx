"use client"

import { Task } from '../../app/page'
import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
)

interface SummaryProps {
  tasks: Task[]
}

export function Summary({ tasks }: SummaryProps) {
  // Calculate task statistics
  const completed = tasks.filter(t => t.progress === 'done').length
  const inProgress = tasks.filter(t => t.progress === 'progress').length
  const notStarted = tasks.filter(t => t.progress === 'start').length

  const data = {
    labels: ['Completed', 'In Progress', 'Not Started'],
    datasets: [
      {
        label: 'Tasks',
        data: [completed, inProgress, notStarted],
        backgroundColor: [
          'rgba(75, 192, 192, 0.2)',
          'rgba(54, 162, 235, 0.2)',
          'rgba(255, 99, 132, 0.2)'
        ],
        borderColor: [
          'rgba(75, 192, 192, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 99, 132, 1)'
        ],
        borderWidth: 1
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: 'Task Summary'
      }
    }
  }

  return (
    <div>
      <h2>Summary</h2>
      <div className="mt-4">
        <Bar data={data} options={options} />
      </div>
    </div>
  )
}
