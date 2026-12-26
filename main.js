
import { tasks } from "./src/data.js";

import {
  hasHighPriorityTask,
  areAllTasksCompleted,
  sortTasksByPriority,
  getUniquePriorities,
  getUniqueTaskTitles,
  groupTasksByStatus,
  updateTaskPriority
} from "./src/taskManager.js";

// =====================================
// TASKFLOW - MAIN TESTING
// =====================================

console.log("\n===== TASKFLOW TESTING =====");

// 1. Basic Task Checks
console.log("\n===== TASK CHECKS =====");

console.log("Has High Priority:", hasHighPriorityTask(tasks));
console.log("Are All Tasks Completed:", areAllTasksCompleted(tasks));

// 2. Unique Data
console.log("\n===== UNIQUE DATA =====");

console.log("Unique Priorities:", getUniquePriorities(tasks));
console.log("Unique Titles:", getUniqueTaskTitles(tasks));

// 3. Group Tasks
console.log("\n===== TASKS GROUPED BY STATUS =====");

const groupedTasks = groupTasksByStatus(tasks);

for (const [status, taskList] of groupedTasks) {
  console.log(`Status: ${status}`);
  console.table(taskList);
}

// 4. Sorting
console.log("\n===== SORTED TASKS BY PRIORITY =====");

console.table(sortTasksByPriority(tasks));

// 5. Update Task Priority
console.log("\n===== UPDATE TASK PRIORITY =====");

const updatedTasks = updateTaskPriority(tasks, 2, "high");

console.table(updatedTasks);

// 6. Original Data Verification
console.log("\n===== ORIGINAL TASKS (UNCHANGED) =====");

console.table(tasks);

console.log("\n===== TESTING COMPLETED =====");
