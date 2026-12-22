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