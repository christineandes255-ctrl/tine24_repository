"use client"
import type { Task } from "@/app/page"
import { Card } from "@/components/ui/card"

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

const categoryColors: Record<Task["category"], string> = {
  All: "bg-gray-100 text-gray-700",
  Work: "bg-blue-100 text-blue-700",
  Personal: "bg-purple-100 text-purple-700",
  Study: "bg-green-100 text-green-700",
  Urgent: "bg-red-100 text-red-700",
}

const statusColors: Record<Task["status"], string> = {
  Todo: "text-gray-500",
  "In Progress": "text-blue-600",
  Completed: "text-green-600",
}

export default function TaskCard({ task, onEdit, onDelete }: TaskCardProps) {
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "Completed"

  return (
    <Card className="bg-card border-border p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-bold text-foreground line-clamp-2">{task.title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{task.description || "No description"}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className={`px-2 py-1 rounded text-xs font-medium ${categoryColors[task.category]}`}>
          {task.category}
        </span>
        <span className={`text-xs font-medium ${statusColors[task.status]}`}>{task.status}</span>
      </div>

      <div className="mb-4">
        <div className="text-xs text-muted-foreground">
          Due: <span className={isOverdue ? "text-red-600 font-semibold" : ""}>{task.dueDate}</span>
        </div>
      </div>

      <div className="flex items-center gap-2 pt-3 border-t border-border">
        <button
          onClick={() => onEdit(task)}
          className="flex-1 px-3 py-2 bg-secondary text-secondary-foreground rounded hover:bg-secondary/80 transition-colors text-sm font-medium"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="flex-1 px-3 py-2 bg-destructive/10 text-destructive rounded hover:bg-destructive/20 transition-colors text-sm font-medium"
        >
          Delete
        </button>
      </div>
    </Card>
  )
}
