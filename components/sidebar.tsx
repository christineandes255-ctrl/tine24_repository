"use client"

interface SidebarProps {
  selectedCategory: string
  onSelectCategory: (category: "All" | "Work" | "Personal" | "Study" | "Urgent") => void
}

const categories = [
  { id: "All", label: "All Tasks", icon: "📋" },
  { id: "Work", label: "Work", icon: "💼" },
  { id: "Personal", label: "Personal", icon: "🏠" },
  { id: "Study", label: "Study", icon: "📚" },
  { id: "Urgent", label: "Urgent", icon: "🔥" },
] as const

export default function Sidebar({ selectedCategory, onSelectCategory }: SidebarProps) {
  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen">
      <div className="p-6 border-b border-sidebar-border">
        <h2 className="text-xl font-bold text-sidebar-foreground">TaskHub</h2>
      </div>

      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelectCategory(category.id as "All" | "Work" | "Personal" | "Study" | "Urgent")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                selectedCategory === category.id
                  ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
            >
              <span className="text-lg">{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-sidebar-foreground/60 text-center">
          <p>© 2025 TaskHub</p>
          <p className="mt-2 text-xs">andeschristine1224@gmail.com</p>
        </div>
      </div>
    </aside>
  )
}
