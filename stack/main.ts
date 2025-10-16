import Stack from "./Stack";

const s = new Stack<number>([3]);
console.log(`stack size: ${s.size}`); // 1
s.push(5); // pushed value: 5
s.pop(); // popped value: 5
s.peek(); // top value: 3
s.empty(); // the stack was emptied
s.peek(); // cannot peek from an empty stack
s.push(2); // pushed value: 2
s.search(2); // value 2 found at position 0 of stack
s.search(7); // value 7 not found at stack
s.push(7); // pushed value: 7
s.push(9); // pushed value: 9
s.print();/*9
            ^
            7
            ^
            2*/