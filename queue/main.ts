import Queue from "./Queue";

const s = new Queue<number>();
console.log(`queue size: $${s.size}`); // 0
s.push(3); // pushed value: 3
s.push(5); // pushed value: 5
s.shift(); // shifted value: 5
s.peek(); // next value: 3
s.empty(); // the queue was emptied
s.peek(); // cannot peek from an empty queue
s.push(2); // pushed value: 2
s.search(2); // value 2 found at position 0 of queue
s.search(7); // value 7 not found at queue
s.push(7); // pushed value: 7
s.push(9); // pushed value: 9
s.print(); // 2 > 7 > 9