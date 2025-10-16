import { IListNode, ILinkedList, NodeOrNull } from '../interfaces';

class ListNode<T> implements IListNode<T> {
    constructor(public val: T, public next: NodeOrNull<T> = null, public prev: NodeOrNull<T> = null) {}
}

export default ListNode;