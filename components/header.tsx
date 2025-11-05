"use client"

interface HeaderProps {
  stats: {
    total: number
    completed: number
    inProgress: number
    todo: number
  }
}

export default function Header({ stats }: HeaderProps) {
  return (
    <header className="bg-card border-b border-border px-6 py-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Tasks</h1>
            <p className="text-muted-foreground mt-1">Manage and track your daily tasks</p>
          </div>
          <div className="flex items-center gap-2 bg-sidebar rounded-full px-4 py-2">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold">
              AC
            </div>
            <span className="text-foreground font-medium">User Profile</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-background rounded-lg p-3">
            <div className="text-sm text-muted-foreground">Total Tasks</div>
            <div className="text-2xl font-bold text-foreground">{stats.total}</div>
          </div>
          <div className="bg-background rounded-lg p-3">
            <div className="text-sm text-muted-foreground">Completed</div>
            <div className="text-2xl font-bold text-green-600">{stats.completed}</div>
          </div>
          <div className="bg-background rounded-lg p-3">
            <div className="text-sm text-muted-foreground">In Progress</div>
            <div className="text-2xl font-bold text-primary">{stats.inProgress}</div>
          </div>
          <div className="bg-background rounded-lg p-3">
            <div className="text-sm text-muted-foreground">To Do</div>
            <div className="text-2xl font-bold text-accent">{stats.todo}</div>
          </div>
        </div>
      </div>
    </header>
  )
}
