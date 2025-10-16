import { IQueue } from '../interfaces';

class Queue<T> implements IQueue<T> {
    constructor(public queue: T[] = []) {}

    get size(): number {
       return this.queue.length;
    }

    get isEmpty(): boolean {
         return this.size === 0;
    }

    push(val: T) {
        this.queue.push(val);
        console.log(`pushed value: ${val}`);
    }

    shift(): T | void {
        if (this.isEmpty) {
            console.log('cannot shift from empty queue');
            return;
        }

        const val = this.queue.shift();
        console.log(`shifted value: ${val}`);
        return val;
    }

    peek(): T | void {
        if (this.isEmpty) {
            console.log('cannot peek from empty queue');
            return;
        }

        const val = this.queue[0];
        console.log(`next value: ${val}`);
        return val;
    }

    search(val: T) {
        if (this.isEmpty) {
            console.log('cannot search from an empty queue');
            return;
        }
        
        for (let i = 0; i < this.size; i++) {
            if (this.queue[i] === val) {
                console.log(`value ${val} found at position ${i} of queue`);
                return;
            }
        }

        console.log(`value ${val} not found at queue`);
    }

    empty() {
        this.queue = [];
        console.log('the queue was emptied');
    }

    print() {
        console.log(this.queue.join(' > '));
    }
}

export default Queue;