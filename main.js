
import { tasks } from "./src/data.js";

import {
  hasHighPriorityTask,
  areAllTasksCompleted,
  sortTasksByPriority,getUniquePriorities,
  getUniqueTaskTitles,
  groupTasksByStatus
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

console.log("===== Unique Priorities ======")
console.log("Unique Priorities: ", getUniquePriorities(tasks))
console.log("===== Unique Title ======")
console.log("Unique Title: ", getUniqueTaskTitles(tasks))
console.log("===== GOT TASKS BY STATUS =====");
console.log(groupTasksByStatus(tasks));
console.log("===== SORTED TASKS =====");
console.table(sortTasksByPriority(tasks));

console.log("===== ORIGINAL TASKS =====");
console.table(tasks);


