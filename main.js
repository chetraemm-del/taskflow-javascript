
import { tasks } from "./src/data.js";

import {
  hasHighPriorityTask,
  areAllTasksCompleted,
  sortTasksByPriority
} from "./src/taskManager.js";

console.log("===== TASKFLOW TESTING =====");

console.log(
  "Has High Priority:",
  hasHighPriorityTask(tasks)
);

console.log(
  "Are All Tasks Completed:",
  areAllTasksCompleted(tasks)
);

console.log("===== SORTED TASKS =====");
console.table(sortTasksByPriority(tasks));

console.log("===== ORIGINAL TASKS =====");
console.table(tasks);
