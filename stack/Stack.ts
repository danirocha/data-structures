import { IStack } from "../interfaces";

class Stack<T> implements IStack<T> {
    constructor(public stack: T[] = []) {}
    
    get size(): number {
        const size = this.stack.length;
        console.log(`stack size: ${size}`);
        return size;
    }

    get isEmpty(): boolean {
        return this.size === 0;
    }

    push(val: T) {
        this.stack.push(val);
        console.log(`pushed value: ${val}`);
    }

    pop(): T | void {
        if (this.isEmpty) {
            console.log('cannot pop from an empty stack');
            return;
        }

        const val = this.stack.pop();
        console.log(`popped value: ${val}`);
        return val;
    }

    peek(): T | void {
        if (this.isEmpty) {
            console.log('cannot peek from an empty stack');
            return;
        }

        const val = this.stack[this.size - 1];
        console.log(`top value: ${val}`);
        return val;
    }

    search(val: T) {
        if (this.isEmpty) {
            console.log('cannot search from an empty stack');
            return;
        }

        for (let i = 0; i < this.size; i++) {
            if (this.stack[i] === val) {
                console.log(`value ${val} found at position ${i} of stack`);
                return;
            }
        }

        console.log(`value ${val} not found at stack`);
    }

    empty() {
        this.stack = [];
        console.log('the stack was emptied');
    }

    print() {
        console.log([...this.stack].reverse().join('\n^\n'));
    }
}

export default Stack;