import { useState, useEffect, useRef } from 'react'
import ToolPageLayout from '../components/layout/ToolPageLayout'
import { ROUTE_BY_ID } from '../data/routes'
import { playClickSound, playTargetChime } from '../utils/sound'
import { getLocalDateKeyOffset } from '../utils/helpers'

const STORAGE_KEY = 'habit_counter_v1'
const PREFS_KEY = 'habit_counter_prefs_v1'

const DEFAULT_HABITS = [
  { id: 'h-water', name: 'Glasses of Water', goal: 8, color: '#0891b2', logs: {} },
  { id: 'h-read', name: 'Pages Read', goal: 20, color: '#4f46e5', logs: {} },
  { id: 'h-dhikr', name: 'Daily Zikr / Mindfulness', goal: 33, color: '#059669', logs: {} },
]

export function computeHabitStreak(habit, now = new Date()) {
  let streak = 0
  for (let i = 0; i < 365; i++) {
    const key = getLocalDateKeyOffset(i, now)
    const count = habit.logs?.[key] || 0
    if (count >= habit.goal) {
      streak++
    } else if (i === 0) {
      continue
    } else {
      break
    }
  }
  return streak
}

export default function HabitCounterPage() {
  const route = ROUTE_BY_ID['habit-counter']
  const [habits, setHabits] = useState(DEFAULT_HABITS)
  const [newName, setNewName] = useState('')
  const [newGoal, setNewGoal] = useState(10)
  const [editingId, setEditingId] = useState(null)
  const [editName, setEditName] = useState('')
  const [editGoal, setEditGoal] = useState('10')
  const [soundOn, setSoundOn] = useState(true)
  const [hydrated, setHydrated] = useState(false)

  const habitsRef = useRef(habits)
  habitsRef.current = habits

  const today = getLocalDateKeyOffset(0)
  const last14Days = Array.from({ length: 14 }, (_, i) => getLocalDateKeyOffset(13 - i))

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')
      if (Array.isArray(saved) && saved.length > 0) {
        setHabits(saved)
        habitsRef.current = saved
      }
      const prefs = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null')
      if (prefs && typeof prefs.soundOn === 'boolean') setSoundOn(prefs.soundOn)
    } catch {
      // ignore
    } finally {
      setHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits))
      localStorage.setItem(PREFS_KEY, JSON.stringify({ soundOn }))
    } catch {
      // ignore
    }
  }, [hydrated, habits, soundOn])

  const bumpHabit = (id, delta) => {
    const target = habitsRef.current.find((h) => h.id === id)
    if (!target) return
    const curr = target.logs?.[today] || 0
    const next = Math.max(0, curr + delta)
    if (next === curr) return

    setHabits((prev) =>
      prev.map((h) => (h.id === id ? { ...h, logs: { ...(h.logs || {}), [today]: next } } : h))
    )
    if (soundOn) {
      if (delta > 0 && curr < target.goal && next >= target.goal) {
        playTargetChime()
      } else {
        playClickSound(delta > 0 ? 'up' : 'down')
      }
    }
  }

  const addHabit = (e) => {
    e.preventDefault()
    if (!newName.trim()) return
    const colors = ['#059669', '#d97706', '#db2777', '#7c3aed', '#2563eb']
    setHabits((prev) => [
      ...prev,
      {
        id: `h-${Date.now()}`,
        name: newName.trim(),
        goal: Math.max(1, parseInt(newGoal, 10) || 1),
        color: colors[prev.length % colors.length],
        logs: {},
      },
    ])
    setNewName('')
    setNewGoal(10)
  }

  const startEdit = (habit) => {
    setEditingId(habit.id)
    setEditName(habit.name)
    setEditGoal(String(habit.goal))
  }

  const saveEdit = (e) => {
    e.preventDefault()
    if (!editName.trim() || !editingId) return
    const parsedGoal = Math.max(1, parseInt(editGoal, 10) || 1)
    setHabits((prev) =>
      prev.map((h) => (h.id === editingId ? { ...h, name: editName.trim(), goal: parsedGoal } : h))
    )
    setEditingId(null)
  }

  const removeHabit = (habit) => {
    if (habits.length <= 1) return
    if (!window.confirm(`Delete "${habit.name}" and its entire streak history?`)) return
    setHabits((prev) => prev.filter((h) => h.id !== habit.id))
    if (editingId === habit.id) setEditingId(null)
  }

  return (
    <ToolPageLayout route={route}>
      <div className="space-y-5">
        {/* Add Habit Form */}
        <form
          onSubmit={addHabit}
          className="rounded-2xl bg-white dark:bg-[#111113] border border-[#E2E8F0] dark:border-zinc-800 shadow-sm p-4 sm:p-5 flex flex-wrap gap-3 items-end"
        >
          <div className="flex-1 min-w-[180px]">
            <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">New Daily Habit</label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g., Push-ups, Steps (k), Reading"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 placeholder:text-slate-400 dark:placeholder:text-zinc-500 text-sm focus:bg-white dark:focus:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>
          <div className="w-28">
            <label className="block text-xs font-semibold text-slate-600 dark:text-zinc-400 mb-1">Daily Goal</label>
            <input
              type="number"
              min="1"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-semibold text-center"
            />
          </div>
          <button
            type="submit"
            className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-sm"
          >
            + Add Habit
          </button>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-semibold"
            aria-label="Toggle Sound"
          >
            {soundOn ? '🔊' : '🔇'}
          </button>
        </form>

        {/* Habit Cards */}
        <div className="space-y-4">
          {habits.map((h) => {
            const count = h.logs?.[today] || 0
            const pct = Math.min(100, Math.round((count / h.goal) * 100))
            const streak = computeHabitStreak(h)
            const done = count >= h.goal
            const isEditing = editingId === h.id

            return (
              <div
                key={h.id}
                className={`rounded-2xl bg-white dark:bg-[#111113] border p-5 sm:p-6 space-y-4 shadow-sm ${
                  done
                    ? 'border-emerald-300 dark:border-emerald-500/40 ring-1 ring-emerald-100 dark:ring-emerald-500/20'
                    : 'border-[#E2E8F0] dark:border-zinc-800'
                }`}
              >
                {isEditing ? (
                  <form onSubmit={saveEdit} className="flex flex-wrap items-end gap-3">
                    <div className="flex-1 min-w-[160px]">
                      <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">Habit Name</label>
                      <input
                        type="text"
                        autoFocus
                        required
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-semibold"
                      />
                    </div>
                    <div className="w-24">
                      <label className="block text-xs font-medium text-slate-500 dark:text-zinc-400 mb-1">Goal</label>
                      <input
                        type="number"
                        min="1"
                        required
                        value={editGoal}
                        onChange={(e) => setEditGoal(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#F8FAFC] dark:bg-zinc-950 border border-[#E2E8F0] dark:border-zinc-800 text-slate-900 dark:text-zinc-100 text-sm font-semibold text-center"
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="h-10 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="h-10 px-3 rounded-xl bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-200 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: h.color }} />
                        <h3 className="text-lg font-bold text-slate-900 dark:text-zinc-100">{h.name}</h3>
                        {done && (
                          <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30 font-semibold">
                            ✓ Goal Hit
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-zinc-400 mt-1 tabular-nums">
                        Today: <strong className="text-slate-900 dark:text-zinc-100">{count} / {h.goal}</strong> ({pct}%) · 🔥 Streak:{' '}
                        <strong className="text-amber-600 dark:text-amber-400">{streak} day{streak === 1 ? '' : 's'}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => bumpHabit(h.id, -1)}
                        disabled={count === 0}
                        className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-[#E2E8F0] dark:border-zinc-800 text-xl text-slate-800 dark:text-zinc-200 disabled:opacity-35"
                        aria-label="Subtract 1"
                      >
                        −
                      </button>
                      <button
                        type="button"
                        onClick={() => bumpHabit(h.id, 1)}
                        style={{ backgroundColor: h.color }}
                        className="px-5 h-11 rounded-xl text-white font-bold text-base shadow-sm hover:brightness-110 active:scale-95"
                        aria-label="Add 1"
                      >
                        +1
                      </button>
                      <button
                        type="button"
                        onClick={() => startEdit(h)}
                        className="w-10 h-11 flex items-center justify-center rounded-xl hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                        aria-label="Edit habit"
                        title="Edit habit & goal"
                      >
                        ✎
                      </button>
                      {habits.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeHabit(h)}
                          className="w-10 h-11 flex items-center justify-center rounded-xl hover:bg-rose-50 dark:hover:bg-rose-500/10 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 text-sm transition-colors"
                          aria-label="Delete habit"
                          title="Delete habit"
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Progress Bar */}
                <div className="h-2.5 rounded-full bg-slate-100 dark:bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${pct}%`, backgroundColor: h.color }}
                  />
                </div>

                {/* 14-Day Activity Grid */}
                <div className="flex items-center justify-between gap-1 pt-1">
                  {last14Days.map((dk) => {
                    const v = h.logs?.[dk] || 0
                    const hit = v >= h.goal
                    const partial = v > 0 && !hit
                    return (
                      <div key={dk} className="flex-1 flex flex-col items-center gap-1" title={`${dk}: ${v}/${h.goal}`}>
                        <div
                          className={`w-full h-5 rounded-md border border-slate-200/70 dark:border-zinc-800 transition-colors ${
                            !hit && !partial ? 'bg-slate-100 dark:bg-zinc-800/80' : ''
                          }`}
                          style={
                            hit
                              ? { backgroundColor: h.color }
                              : partial
                              ? { backgroundColor: `${h.color}55` }
                              : undefined
                          }
                        />
                        <span className="text-[10px] text-slate-400 dark:text-zinc-500 hidden sm:inline">{dk.slice(8)}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </ToolPageLayout>
  )
}
