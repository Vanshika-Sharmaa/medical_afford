
const notifications = [
  { title: "Exam Result", type: "result", timestamp: "2026-04-30T10:00:00Z" },
  { title: "Placement Drive", type: "placement", timestamp: "2026-05-01T09:00:00Z" },
  { title: "Hackathon Event", type: "event", timestamp: "2026-05-02T08:00:00Z" },
  { title: "Workshop", type: "event", timestamp: "2026-05-01T06:00:00Z" },
  { title: "Internship Result", type: "result", timestamp: "2026-04-29T08:00:00Z" }
];

const LIMIT = 10;

function getPriority(n) {
  const weightMap = { event: 3, result: 2, placement: 1 };
  const weight = weightMap[n.type] || 0;

  const hoursOld = (Date.now() - new Date(n.timestamp).getTime()) / (1000 * 60 * 60);
  const recency = 1 / (hoursOld + 1);

  return (weight * 0.7) + (recency * 0.3);
}


class MinHeap {
  constructor() {
    this.heap = [];
  }

  insert(item) {
    this.heap.push(item);
    this.heap.sort((a, b) => a.priority - b.priority); // keep smallest first
  }

  replaceMin(item) {
    this.heap[0] = item;
    this.heap.sort((a, b) => a.priority - b.priority);
  }

  getMin() {
    return this.heap[0];
  }

  size() {
    return this.heap.length;
  }
}

const heap = new MinHeap();

notifications.forEach(n => {
  const obj = { ...n, priority: getPriority(n) };

  if (heap.size() < LIMIT) {
    heap.insert(obj);
  } else if (obj.priority > heap.getMin().priority) {
    heap.replaceMin(obj);
  }
});

const result = heap.heap.sort((a, b) => b.priority - a.priority);

console.log("\n Top Notifications:\n");
result.forEach((n, i) => {
  console.log(`${i + 1}. ${n.title} | ${n.type} | ${n.priority.toFixed(4)}`);
});