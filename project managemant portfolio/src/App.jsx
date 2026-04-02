import { useMemo, useState } from 'react'

const uid = () =>
  typeof crypto !== 'undefined' && crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now()) + String(Math.random()).slice(2)

const statusOrder = ['todo', 'in_progress', 'done']

const statusMeta = {
  todo: {
    label: 'To do',
    pill:
      'bg-zinc-100 text-zinc-800 ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-200 dark:ring-zinc-800',
  },
  in_progress: {
    label: 'In progress',
    pill:
      'bg-amber-50 text-amber-800 ring-amber-200 dark:bg-amber-950/40 dark:text-amber-200 dark:ring-amber-900',
  },
  done: {
    label: 'Done',
    pill:
      'bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-200 dark:ring-emerald-900',
  },
}

const priorities = {
  low: {
    label: 'Low',
    pill:
      'bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950/30 dark:text-sky-200 dark:ring-sky-900',
  },
  medium: {
    label: 'Medium',
    pill:
      'bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-950/30 dark:text-indigo-200 dark:ring-indigo-900',
  },
  high: {
    label: 'High',
    pill:
      'bg-rose-50 text-rose-700 ring-rose-200 dark:bg-rose-950/30 dark:text-rose-200 dark:ring-rose-900',
  },
  urgent: {
    label: 'Urgent',
    pill:
      'bg-fuchsia-50 text-fuchsia-800 ring-fuchsia-200 dark:bg-fuchsia-950/30 dark:text-fuchsia-200 dark:ring-fuchsia-900',
  },
}

const projects = [
  { id: 'all', name: 'All projects' },
  { id: 'marketing', name: 'Marketing Website' },
  { id: 'mobile', name: 'Mobile App' },
  { id: 'backend', name: 'Backend API' },
]

const assignees = ['Alice', 'Bob', 'Chloe', 'Devon', 'Ethan']

const toDateInputValue = (date) => {
  const d = new Date(date)
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}-${mm}-${dd}`
}

const parseDueDate = (s) => {
  const d = new Date(`${s}T00:00:00`)
  if (Number.isNaN(d.getTime())) return null
  d.setHours(0, 0, 0, 0)
  return d
}

const isOverdue = (dueDate, status) => {
  if (!dueDate) return false
  if (status === 'done') return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return dueDate.getTime() < today.getTime()
}

const isDueSoon = (dueDate, status, days) => {
  if (!dueDate) return false
  if (status === 'done') return false
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const end = new Date(today)
  end.setDate(end.getDate() + days)
  return dueDate.getTime() >= today.getTime() && dueDate.getTime() <= end.getTime()
}

const formatDue = (dueDateStr) => {
  const due = parseDueDate(dueDateStr)
  if (!due) return 'No due date'
  return new Intl.DateTimeFormat(undefined, { month: 'short', day: '2-digit' }).format(
    due,
  )
}

const timeAgo = (iso) => {
  const t = new Date(iso)
  if (Number.isNaN(t.getTime())) return ''
  const diffMs = Date.now() - t.getTime()
  const s = Math.max(0, Math.floor(diffMs / 1000))
  const m = Math.floor(s / 60)
  const h = Math.floor(m / 60)
  const d = Math.floor(h / 24)
  if (d > 0) return `${d}d ago`
  if (h > 0) return `${h}h ago`
  if (m > 0) return `${m}m ago`
  return 'Just now'
}

const initials = (name) => {
  const parts = name.split(' ').filter(Boolean)
  const a = parts[0]?.[0] ?? ''
  const b = parts[1]?.[0] ?? ''
  return (a + b).toUpperCase()
}

const initialTasks = (() => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const d = (offsetDays) => {
    const x = new Date(today)
    x.setDate(x.getDate() + offsetDays)
    return toDateInputValue(x)
  }

  return [
    {
      id: uid(),
      title: 'Update hero section copy',
      project: 'marketing',
      status: 'todo',
      priority: 'medium',
      assignee: 'Alice',
      dueDate: d(2),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    },
    {
      id: uid(),
      title: 'Wireframe onboarding flow',
      project: 'mobile',
      status: 'in_progress',
      priority: 'high',
      assignee: 'Devon',
      dueDate: d(5),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 22).toISOString(),
    },
    {
      id: uid(),
      title: 'Set up rate limiting for API',
      project: 'backend',
      status: 'todo',
      priority: 'urgent',
      assignee: 'Ethan',
      dueDate: d(-1),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    },
    {
      id: uid(),
      title: 'Create campaign landing page',
      project: 'marketing',
      status: 'in_progress',
      priority: 'high',
      assignee: 'Bob',
      dueDate: d(7),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 30).toISOString(),
    },
    {
      id: uid(),
      title: 'Implement push notification handler',
      project: 'mobile',
      status: 'done',
      priority: 'medium',
      assignee: 'Chloe',
      dueDate: d(-3),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    },
    {
      id: uid(),
      title: 'Refactor auth middleware',
      project: 'backend',
      status: 'done',
      priority: 'low',
      assignee: 'Alice',
      dueDate: d(-8),
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
    },
  ]
})()

const initialActivity = [
  { id: uid(), at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), text: 'Kickoff: review priorities for this sprint.' },
  { id: uid(), at: new Date(Date.now() - 1000 * 60 * 45).toISOString(), text: 'Status updated: “Wireframe onboarding flow” moved to In progress.' },
  { id: uid(), at: new Date(Date.now() - 1000 * 60 * 18).toISOString(), text: 'New task: “Update hero section copy” added to To do.' },
  { id: uid(), at: new Date(Date.now() - 1000 * 60 * 10).toISOString(), text: 'Heads up: “Set up rate limiting for API” is now overdue.' },
  { id: uid(), at: new Date(Date.now() - 1000 * 60 * 4).toISOString(), text: 'Completed: “Implement push notification handler”.' },
]

function Icon({ name, className }) {
  const common = { className, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }
  if (name === 'search') {
    return (
      <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.2-3.2" />
      </svg>
    )
  }
  if (name === 'plus') {
    return (
      <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
        <path d="M12 5v14" />
        <path d="M5 12h14" />
      </svg>
    )
  }
  if (name === 'trash') {
    return (
      <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
        <path d="M4 7h16" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
        <path d="M6 7l1 14h10l1-14" />
        <path d="M9 7V4h6v3" />
      </svg>
    )
  }
  if (name === 'bolt') {
    return (
      <svg viewBox="0 0 24 24" {...common} aria-hidden="true">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
      </svg>
    )
  }
  return null
}

function TaskModal({ open, onClose, onCreate }) {
  const defaultProjectId = projects.find((p) => p.id !== 'all')?.id ?? 'marketing'
  const [title, setTitle] = useState('')
  const [project, setProject] = useState(defaultProjectId)
  const [status, setStatus] = useState('todo')
  const [priority, setPriority] = useState('medium')
  const [assignee, setAssignee] = useState(assignees[0])
  const [dueDate, setDueDate] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + 3)
    d.setHours(0, 0, 0, 0)
    return toDateInputValue(d)
  })

  const canSubmit = title.trim().length >= 2

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-zinc-900/40 backdrop-blur-sm" onClick={onClose} />
      <div
        className="absolute right-4 top-4 left-4 mx-auto max-w-xl rounded-2xl bg-white text-zinc-900 shadow-xl ring-1 ring-zinc-200 dark:bg-zinc-950 dark:text-zinc-100 dark:ring-zinc-800"
        role="dialog"
        aria-modal="true"
        aria-label="Create new task"
      >
        <div className="flex items-center justify-between gap-4 border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-violet-600 text-white">
                <Icon name="bolt" className="h-5 w-5" />
              </span>
              <h2 className="truncate text-base font-semibold">Create task</h2>
            </div>
            <p className="mt-1 text-sm text-zinc-500">Add work to your board.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
            aria-label="Close modal"
          >
            <span className="text-lg leading-none">×</span>
          </button>
        </div>

        <form
          className="space-y-4 px-5 py-4"
          onSubmit={(e) => {
            e.preventDefault()
            if (!canSubmit) return
            onCreate({
              title: title.trim(),
              project,
              status,
              priority,
              assignee,
              dueDate,
            })
          }}
        >
          <div>
            <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
              Title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Draft Q2 marketing plan"
              className="w-full rounded-xl bg-zinc-100 px-4 py-2 text-sm text-zinc-900 ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Project
              </label>
              <select
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
              >
                {projects
                  .filter((p) => p.id !== 'all')
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
              >
                {statusOrder.map((s) => (
                  <option key={s} value={s}>
                    {statusMeta[s].label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Priority
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
              >
                {Object.entries(priorities).map(([key, meta]) => (
                  <option key={key} value={key}>
                    {meta.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Assignee
              </label>
              <select
                value={assignee}
                onChange={(e) => setAssignee(e.target.value)}
                className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
              >
                {assignees.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                Due date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div className="flex items-end">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Tip: Use the status dropdown on a task card to move it.
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Create task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function ProjectDashboardApp() {
  const [selectedProject, setSelectedProject] = useState('all')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const [tasks, setTasks] = useState(initialTasks)
  const [activity, setActivity] = useState(initialActivity)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalKey, setModalKey] = useState(0)

  const scopedTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (selectedProject !== 'all' && t.project !== selectedProject) return false
      if (statusFilter !== 'all' && t.status !== statusFilter) return false
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false
      if (!search.trim()) return true
      const q = search.trim().toLowerCase()
      return (
        t.title.toLowerCase().includes(q) ||
        projects.find((p) => p.id === t.project)?.name.toLowerCase().includes(q) ||
        t.assignee.toLowerCase().includes(q)
      )
    })
  }, [tasks, selectedProject, statusFilter, priorityFilter, search])

  const tasksForStats = useMemo(() => {
    return tasks.filter((t) => {
      if (selectedProject === 'all') return true
      return t.project === selectedProject
    })
  }, [tasks, selectedProject])

  const stats = useMemo(() => {
    const total = tasksForStats.length
    const done = tasksForStats.filter((t) => t.status === 'done').length
    const overdue = tasksForStats.filter((t) => isOverdue(parseDueDate(t.dueDate), t.status)).length
    const dueSoon = tasksForStats.filter((t) => isDueSoon(parseDueDate(t.dueDate), t.status, 7)).length
    const completedRate = total === 0 ? 0 : Math.round((done / total) * 100)
    return { total, done, overdue, dueSoon, completedRate }
  }, [tasksForStats])

  const tasksSorted = useMemo(() => {
    const copy = [...scopedTasks]
    copy.sort((a, b) => {
      const da = parseDueDate(a.dueDate)?.getTime() ?? Number.POSITIVE_INFINITY
      const db = parseDueDate(b.dueDate)?.getTime() ?? Number.POSITIVE_INFINITY
      if (da !== db) return da - db
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
    return copy
  }, [scopedTasks])

  const tasksByStatus = useMemo(() => {
    const map = { todo: [], in_progress: [], done: [] }
    for (const t of tasksSorted) map[t.status].push(t)
    return map
  }, [tasksSorted])

  const upcoming = useMemo(() => {
    return tasks
      .filter((t) => isDueSoon(parseDueDate(t.dueDate), t.status, 7))
      .filter((t) => (selectedProject === 'all' ? true : t.project === selectedProject))
      .sort((a, b) => (parseDueDate(a.dueDate)?.getTime() ?? 0) - (parseDueDate(b.dueDate)?.getTime() ?? 0))
      .slice(0, 5)
  }, [tasks, selectedProject])

  const overdue = useMemo(() => {
    return tasks
      .filter((t) => isOverdue(parseDueDate(t.dueDate), t.status))
      .filter((t) => (selectedProject === 'all' ? true : t.project === selectedProject))
      .sort((a, b) => (parseDueDate(a.dueDate)?.getTime() ?? 0) - (parseDueDate(b.dueDate)?.getTime() ?? 0))
      .slice(0, 5)
  }, [tasks, selectedProject])

  const addActivity = (text) => {
    setActivity((prev) => [{ id: uid(), at: new Date().toISOString(), text }, ...prev].slice(0, 10))
  }

  const moveTask = (id, nextStatus) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    if (task.status === nextStatus) return
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t)))
    addActivity(`Moved “${task.title}” to ${statusMeta[nextStatus].label}.`)
  }

  const deleteTask = (id) => {
    const task = tasks.find((t) => t.id === id)
    if (!task) return
    const ok = window.confirm(`Delete task “${task.title}”?`)
    if (!ok) return
    setTasks((prev) => prev.filter((t) => t.id !== id))
    addActivity(`Deleted “${task.title}”.`)
  }

  const createTask = (draft) => {
    const task = {
      id: uid(),
      title: draft.title,
      project: draft.project,
      status: draft.status,
      priority: draft.priority,
      assignee: draft.assignee,
      dueDate: draft.dueDate,
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [task, ...prev])
    const projName = projects.find((p) => p.id === draft.project)?.name ?? 'Project'
    addActivity(`New task: “${task.title}” added to ${projName}.`)
    setIsModalOpen(false)
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="hidden w-64 flex-col border-r border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950 md:flex">
          <div className="flex items-center gap-3 px-1 pt-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-white font-semibold">
              PM
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">Workspace</div>
              <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">Project Management</div>
            </div>
          </div>

          <div className="mt-6">
            <div className="px-1 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Projects
            </div>
            <div className="mt-2 space-y-1">
              {projects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedProject(p.id)}
                  className={[
                    'w-full rounded-xl px-3 py-2 text-left text-sm transition ring-1',
                    selectedProject === p.id
                      ? 'bg-violet-50 ring-violet-200 text-violet-900 dark:bg-violet-900/20 dark:ring-violet-900/60 dark:text-violet-200'
                      : 'bg-transparent ring-transparent hover:bg-zinc-50 hover:ring-zinc-200 dark:hover:bg-zinc-900/50 dark:hover:ring-zinc-800',
                  ].join(' ')}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto pt-6">
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">This sprint</div>
              <div className="mt-2 text-2xl font-semibold">{stats.completedRate}%</div>
              <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                Completed tasks
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top bar */}
          <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/70">
            <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-white font-semibold md:hidden">
                  PM
                </div>
                <div>
                  <h1 className="text-base font-semibold leading-tight sm:text-lg">
                    Project Dashboard
                  </h1>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Plan, track, and deliver
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative">
                  <Icon
                    name="search"
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search tasks, projects, people..."
                    className="w-full rounded-2xl bg-zinc-100 pl-9 pr-3 py-2 text-sm outline-none ring-1 ring-transparent transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setModalKey((k) => k + 1)
                    setIsModalOpen(true)
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-violet-500"
                >
                  <Icon name="plus" className="h-4 w-4" />
                  New Task
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="px-4 pb-3 sm:px-6">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <option value="all">All</option>
                    {statusOrder.map((s) => (
                      <option key={s} value={s}>
                        {statusMeta[s].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Priority
                  </label>
                  <select
                    value={priorityFilter}
                    onChange={(e) => setPriorityFilter(e.target.value)}
                    className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    <option value="all">All</option>
                    {Object.entries(priorities).map(([key, meta]) => (
                      <option key={key} value={key}>
                        {meta.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                    Project
                  </label>
                  <select
                    value={selectedProject}
                    onChange={(e) => setSelectedProject(e.target.value)}
                    className="w-full rounded-xl bg-zinc-100 px-3 py-2 text-sm ring-1 ring-transparent outline-none transition focus:ring-violet-500 dark:bg-zinc-900 dark:text-zinc-100"
                  >
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </header>

          {/* Content */}
          <main className="flex-1 p-4 sm:p-6">
            {/* Stats */}
            <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Total tasks</div>
                <div className="mt-2 text-2xl font-semibold">{stats.total}</div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  Across your selected project
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Overdue</div>
                <div className="mt-2 text-2xl font-semibold text-rose-600 dark:text-rose-300">
                  {stats.overdue}
                </div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">Needs attention</div>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">Due in 7 days</div>
                <div className="mt-2 text-2xl font-semibold text-amber-600 dark:text-amber-300">
                  {stats.dueSoon}
                </div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  Keep momentum
                </div>
              </div>
              <div className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  Completion
                </div>
                <div className="mt-2 text-2xl font-semibold text-violet-600 dark:text-violet-300">
                  {stats.completedRate}%
                </div>
                <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                  {stats.done} done out of {stats.total}
                </div>
              </div>
            </section>

            <section className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
              {/* Kanban */}
              <div className="xl:col-span-2">
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                  {statusOrder.map((s) => (
                    <div
                      key={s}
                      className="rounded-2xl bg-white p-3 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800"
                    >
                      <div className="flex items-center justify-between px-1">
                        <div className="text-sm font-semibold">{statusMeta[s].label}</div>
                        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 ring-1 ring-zinc-200 dark:bg-zinc-950 dark:text-zinc-300 dark:ring-zinc-800">
                          {tasksByStatus[s].length}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2">
                        {tasksByStatus[s].length === 0 ? (
                          <div className="px-1 py-6 text-center text-sm text-zinc-500">
                            No tasks
                          </div>
                        ) : (
                          tasksByStatus[s].map((t) => {
                            const due = parseDueDate(t.dueDate)
                            const overdueFlag = isOverdue(due, t.status)
                            const soonFlag = isDueSoon(due, t.status, 7)
                            const dueStyle = overdueFlag
                              ? 'text-rose-600 dark:text-rose-300'
                              : soonFlag
                                ? 'text-amber-700 dark:text-amber-300'
                                : 'text-zinc-600 dark:text-zinc-300'
                            const projectName =
                              projects.find((p) => p.id === t.project)?.name ?? t.project
                            return (
                              <article
                                key={t.id}
                                className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 transition hover:bg-white dark:border-zinc-800 dark:bg-zinc-950"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                      <div
                                        className="h-7 w-7 flex-none rounded-full bg-zinc-200 text-xs font-semibold text-zinc-900 flex items-center justify-center dark:bg-zinc-800 dark:text-zinc-100"
                                        title={t.assignee}
                                      >
                                        {initials(t.assignee)}
                                      </div>
                                      <p className="truncate text-sm font-semibold">{t.title}</p>
                                    </div>
                                    <p className="mt-1 truncate text-xs text-zinc-500">
                                      {projectName}
                                    </p>
                                  </div>
                                  <span className={`${priorities[t.priority].pill} shrink-0 inline-flex items-center justify-center rounded-full px-2 py-1 text-xs ring-1`}>
                                    {priorities[t.priority].label}
                                  </span>
                                </div>

                                <div className="mt-3 flex items-center justify-between gap-3">
                                  <div className={`text-xs font-medium ${dueStyle}`}>
                                    Due {formatDue(t.dueDate)}
                                    {overdueFlag ? ' (overdue)' : null}
                                  </div>
                                </div>

                                <div className="mt-3 flex items-center gap-2">
                                  <label className="sr-only" htmlFor={`status-${t.id}`}>
                                    Move {t.title}
                                  </label>
                                  <select
                                    id={`status-${t.id}`}
                                    value={t.status}
                                    onChange={(e) => moveTask(t.id, e.target.value)}
                                    className="w-full rounded-lg bg-zinc-100 px-2 py-1 text-xs ring-1 ring-zinc-200 outline-none transition focus:ring-violet-500 dark:bg-zinc-800 dark:ring-zinc-700 dark:text-zinc-100"
                                  >
                                    {statusOrder.map((ns) => (
                                      <option key={ns} value={ns}>
                                        {statusMeta[ns].label}
                                      </option>
                                    ))}
                                  </select>
                                  <button
                                    type="button"
                                    onClick={() => deleteTask(t.id)}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-200 hover:text-zinc-900 dark:hover:bg-zinc-800"
                                    aria-label={`Delete task ${t.title}`}
                                  >
                                    <Icon name="trash" className="h-4 w-4" />
                                  </button>
                                </div>
                              </article>
                            )
                          })
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right side */}
              <div className="space-y-4">
                <section className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold">Overdue</h2>
                    <span className="rounded-full bg-rose-50 px-2 py-0.5 text-xs text-rose-700 ring-1 ring-rose-200 dark:bg-rose-950/30 dark:text-rose-200 dark:ring-rose-900">
                      {overdue.length}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {overdue.length === 0 ? (
                      <div className="text-sm text-zinc-500">Nothing overdue.</div>
                    ) : (
                      overdue.map((t) => {
                        const projectName =
                          projects.find((p) => p.id === t.project)?.name ?? t.project
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => moveTask(t.id, 'in_progress')}
                            className="w-full rounded-xl border border-rose-200 bg-rose-50 p-3 text-left transition hover:bg-white dark:border-rose-900/60 dark:bg-rose-950/20 dark:hover:bg-zinc-950"
                            aria-label={`Move overdue task ${t.title} to in progress`}
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold">{t.title}</div>
                                <div className="mt-1 truncate text-xs text-zinc-600 dark:text-zinc-300">
                                  {projectName}
                                </div>
                              </div>
                              <div className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                                {formatDue(t.dueDate)}
                              </div>
                            </div>
                          </button>
                        )
                      })
                    )}
                  </div>
                </section>

                <section className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold">Upcoming</h2>
                    <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs text-amber-700 ring-1 ring-amber-200 dark:bg-amber-950/30 dark:text-amber-200 dark:ring-amber-900">
                      {upcoming.length}
                    </span>
                  </div>
                  <div className="mt-3 space-y-2">
                    {upcoming.length === 0 ? (
                      <div className="text-sm text-zinc-500">No tasks due soon.</div>
                    ) : (
                      upcoming.map((t) => {
                        const projectName =
                          projects.find((p) => p.id === t.project)?.name ?? t.project
                        return (
                          <div
                            key={t.id}
                            className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <div className="truncate text-sm font-semibold">{t.title}</div>
                                <div className="mt-1 truncate text-xs text-zinc-600 dark:text-zinc-300">
                                  {projectName}
                                </div>
                              </div>
                              <div className="text-xs font-semibold text-amber-700 dark:text-amber-300">
                                {formatDue(t.dueDate)}
                              </div>
                            </div>
                          </div>
                        )
                      })
                    )}
                  </div>
                </section>

                <section className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200 dark:bg-zinc-900 dark:ring-zinc-800">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-semibold">Activity</h2>
                    <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                      Latest
                    </span>
                  </div>
                  <div className="mt-3 space-y-3">
                    {activity.map((a) => (
                      <div key={a.id} className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{a.text}</div>
                        </div>
                        <div className="shrink-0 text-xs font-semibold text-zinc-500">
                          {timeAgo(a.at)}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </section>
          </main>
        </div>
      </div>

      <TaskModal
        key={modalKey}
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onCreate={createTask}
      />
    </div>
  )
}

export default function App() {
  return <ProjectDashboardApp />
}
