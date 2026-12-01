export type Task = { id: string; title: string; done: boolean };
export type Filter = "all" | "active" | "completed";

export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  if (filter === "all") return tasks;
  return tasks.filter((t) => t.done === (filter === "completed"));
}

// Ignores anything in storage that isn't a valid task list.
export function parseTasks(raw: string | null): Task[] {
  try {
    const data: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(data)) return [];
    return data.filter(
      (t): t is Task =>
        typeof t?.id === "string" &&
        typeof t?.title === "string" &&
        typeof t?.done === "boolean",
    );
  } catch {
    return [];
  }
}
