import { ILinkedList, NodeOrNull } from '../interfaces';
import ListNode from './ListNode';

class DoublyLinkedList<T> implements ILinkedList<T> {
    public head: NodeOrNull<T>;
    public tail: NodeOrNull<T>;

    constructor(public val?: T) {
        this.head = val ? new ListNode<T>(val) : null;
        this.tail = this.head;
    }

    get isEmpty (): boolean {
        return this.head === null && this.tail === null;
    }

    search (val: T) {
        if (this.isEmpty) {
            console.log(`value ${val} not found at linked list`);
            return;
        }
        
        if (this.head && this.head.val === val) {
            console.log(`value ${val} found at head of linked list`);
         } else if (this.tail !== this.head && this.tail && this.tail.val === val) {
            console.log(`value ${val} found at tail of linked list`);
         } else {
            let node = this.head?.next;
            let pos = 1;

            if (node) {
                do {
                    if (node && node.val === val) {
                        console.log(`value ${val} found at position ${pos} of linked list`);
                        return;
                    }

                    node = node?.next;
                    pos++;
                } while (node?.next);
            }

            console.log(`value ${val} not found at linked list`);
        }
    }

    insert (val: T, position?: number) {
        const node = new ListNode<T>(val);

        if (this.isEmpty) { // empty list
            this.head = node;
            this.tail = node;
        } else if (position === undefined || position === null) { // insert at tail
            node.prev = this.tail;
            if (this.tail) this.tail.next = node;
            this.tail = node;
        } else  if (position === 0) { // insert at head
            node.next = this.head;
            if (this.head) this.head.prev = node;
            this.head = node;
        } else { // insert in the middle
            let curr = this.head;

            for (let i = 1; i < position; i++) { curr = curr ? curr.next : null; }

            node.prev = curr;
            node.next = curr ? curr.next : null;

            if (curr) {
                if (curr.next) curr.next.prev = node;
                curr.next = node;
            }
        }

        console.log(`value ${val} inserted at ${position !== undefined ? `position ${position}` : 'tail'}`);
    }

    remove (val: T) {
        if (this.isEmpty) {
            console.log(`cannot remove value ${val} from an empty list`)
            return;
        }

        if (this.head && this.head.val === val) { // remove from head
            this.head = this.head.next;
            if (this.head === null) this.tail = null; // list is now empty
            else this.head.prev = null;
        } else if (this.tail && this.tail.val === val) { // remove from tail
            this.tail = this.tail.prev ? this.tail.prev : null;
            if (this.tail?.next) this.tail.next = null;
        } else { // remove from middle
            let curr = this.head;

            while (curr !== this.tail && curr?.val !== val) {
                curr = curr ? curr.next : null;
            }

            if (curr?.val !== val) {
                console.log(`value ${val} not found at linked list`);
                return;
            }

            if (curr.prev) curr.prev.next = curr.next;
            if (curr.next) curr.next.prev = curr.prev;
        }
        
        console.log(`value ${val} removed`);
    }

    empty () {
        this.head = null;
        this.tail = null;
        console.log('the list was emptied');
    }

    print () {
        let node = this.head;
        const list: (T | 'null')[] = [];

        while (node) {
            list.push(node.val);
            node = node.next;
        }

        list.push('null');
        console.log(list.join(' <-> '));
    }
}

export default DoublyLinkedList;