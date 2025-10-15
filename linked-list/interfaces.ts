type NodeOrNull<T> = IListNode<T> | null;

interface IListNode<T> {
    val: T,
    next: NodeOrNull<T>,
    prev?: NodeOrNull<T>
}

interface ILinkedList<T> {
    head: NodeOrNull<T>,
    tail: NodeOrNull<T>,
    isEmpty: boolean,
    search(val: T): void,
    insert(val: T, position: number): void,
    remove(val: T): void,
    empty(): void,
    print(): void,
}

export { IListNode, ILinkedList, NodeOrNull };