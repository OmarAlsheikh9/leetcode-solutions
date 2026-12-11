// Common LeetCode data structure definitions

declare class ListNode {
    val: number;
    next: ListNode | null;
    constructor(val?: number, next?: ListNode | null);
}

declare class TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
    constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null);
}

declare class Node {
    val: number;
    children: Node[];
    constructor(val?: number, children?: Node[]);
}

declare class _Node {
    val: number;
    next: _Node | null;
    random: _Node | null;
    constructor(val?: number, next?: _Node, random?: _Node);
}
