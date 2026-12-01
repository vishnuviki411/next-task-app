"use client";

import { useEffect, useState, type FormEvent } from "react";
import { filterTasks, parseTasks, type Filter, type Task } from "@/lib/tasks";

const STORAGE_KEY = "tasks";
const FILTERS: Filter[] = ["all", "active", "completed"];

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [loaded, setLoaded] = useState(false);

  // localStorage exists only in the browser, so read it after mounting.
  useEffect(() => {
    try {
      setTasks(parseTasks(localStorage.getItem(STORAGE_KEY)));
    } catch {
      // Storage is blocked: the app still works, without saving.
    }
    setLoaded(true);
  }, []);

  // Wait until loaded, so the empty initial state doesn't overwrite saved tasks.
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {}
  }, [tasks, loaded]);

  function addTask(e: FormEvent) {
    e.preventDefault();
    const text = title.trim();
    if (!text) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    setTasks((prev) => [...prev, { id, title: text, done: false }]);
    setTitle("");
  }

  function toggleTask(id: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  function deleteTask(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  if (!loaded) return <p>Loading…</p>;

  const visible = filterTasks(tasks, filter);
  const remaining = filterTasks(tasks, "active").length;

  return (
    <section>
      <form onSubmit={addTask}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What needs to be done?"
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <nav>
        {FILTERS.map((f) => (
          <button
            key={f}
            className={f === filter ? "selected" : ""}
            aria-pressed={f === filter}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </nav>

      {visible.length === 0 ? (
        <p>No tasks here.</p>
      ) : (
        <ul>
          {visible.map((t) => (
            <li key={t.id}>
              <label className={t.done ? "done" : ""}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t.id)}
                />
                <span>{t.title}</span>
              </label>
              <button
                onClick={() => deleteTask(t.id)}
                aria-label={`Delete ${t.title}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>{remaining} remaining</p>
    </section>
  );
}
