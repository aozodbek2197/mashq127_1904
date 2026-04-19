// 1-mashq
function groupBy(arr, keyFn) {
  return arr.reduce((groups, item) => {
    const key = keyFn(item);
    if (!groups[key]) groups[key] = [];
    groups[key].push(item);
    return groups;
  }, {});
}

const users = [{id:1, age:25}, {id:2, age:25}, {id:3, age:30}];
console.log(groupBy(users, u => u.age));
// 2-mashq
class AsyncQueue {
  constructor() { this.queue = []; this.processing = false; }

  async add(task) {
    this.queue.push(task);
    if (!this.processing) this.process();
  }

  async process() {
    this.processing = true;
    while (this.queue.length) {
      await this.queue.shift()();
    }
    this.processing = false;
  }
}
