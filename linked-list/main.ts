import DoublyLinkedList from './DoublyLinkedList';
import SinglyLinkedList from './SinglyLinkedList';

// Singly Linked List
// head -> n2 -> n3 -> n4 -> tail -> null
const sll = new SinglyLinkedList<number>();
sll.print(); // null

sll.insert(3); // value 3 inserted at tail
sll.print(); // 3 -> null

sll.insert(1, 0); // value 1 inserted at position 0
sll.print(); // 1 -> 3 -> null

sll.insert(2, 1); // value 2 inserted at position 1
sll.print(); // 1 -> 2 -> 3 -> null

sll.search(1); // value 1 found at head of linked list
sll.search(2); // value 2 found at position 1 of linked list
sll.search(3); // value 3 found at tail of linked list
sll.search(7); // value 7 not found at linked list

sll.remove(2); // value 2 removed
sll.print(); // 1 -> 3 -> null

sll.empty(); // the list was emptied
sll.print(); // null

sll.remove(3); // cannot remove value 3 from an empty list

// Doubly Linked List
// head <-> n2 <-> n3 <-> n4 <-> tail <-> null
const dll = new DoublyLinkedList<number>();
dll.print(); // null

dll.insert(3); // value 3 inserted at tail
dll.print(); // 3 <-> null

dll.insert(1, 0); // value 1 inserted at position 0
dll.print(); // 1 <-> 3 <-> null

dll.insert(2, 1); // value 2 inserted at position 1
dll.print(); // 1 <-> 2 <-> 3 <-> null

dll.search(1); // value 1 found at head of linked list
dll.search(2); // value 2 found at position 1 of linked list
dll.search(3); // value 3 found at tail of linked list
dll.search(7); // value 7 not found at linked list

dll.remove(2); // value 2 removed
dll.print(); // 1 <-> 3 <-> null

dll.empty(); // the list was emptied
dll.print(); // null

dll.remove(3); // cannot remove value 3 from an empty list