type NodeOrNull<T> = IListNode<T> | null;

interface IDataStructure<T> {
    isEmpty: boolean,
    search(val: T): void,
    empty(): void,
    print(): void,
}

interface IListNode<T> {
    val: T,
    next: NodeOrNull<T>,
    prev?: NodeOrNull<T>
}

interface ILinkedList<T> extends IDataStructure<T> {
    head: NodeOrNull<T>,
    tail: NodeOrNull<T>,
    insert(val: T, position: number): void,
    remove(val: T): void,
}

interface IStack<T> extends IDataStructure<T> {
    stack: T[],
    size: number
    push(val: T): void,
    pop(): T | void,
    peek(): T | void,
}

interface IQueue<T> extends IDataStructure<T> {
    queue: T[],
    size: number
    push(val: T): void,
    shift(): T | void,
    peek(): T | void,
}

export { IListNode, ILinkedList, NodeOrNull, IStack, IQueue };