export function hasHighPriorityTask(tasks){
    return tasks.some((task) => task.priority === "high");
}
export function areAllTasksCompleted(tasks){
    return tasks.every((task) => task.status === "completed")
}

const rank = { high: 1, medium: 2, low: 3 };
export function sortTasksByPriority(tasks){
    return [...tasks].sort((task1, task2) => rank[task1.priority] - rank[task2.priority] );
}
export function getUniquePriorities(tasks){
    const uniquePriorities = new Set()
    tasks.forEach( task => {
        uniquePriorities.add(task.priority)
    });
    return [...uniquePriorities];
}
export function getUniqueTaskTitles(tasks){
    return [...new Set(tasks.map(task => task.title))]
}

export function groupTasksByStatus(tasks) {
  const grouped = new Map();
  tasks.forEach((task) => {
    const status = task.status;
    if (!grouped.has(status)) {
      grouped.set(status, []);
    }
    grouped.get(status).push(task);
  });
  return grouped;
}
export function updateTaskPriority(tasks, taskId, newPriority) {
  return tasks.map((task) =>
    task.id === taskId ? { ...task, priority: newPriority } : task
  );
}