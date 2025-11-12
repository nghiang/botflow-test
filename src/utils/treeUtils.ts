import { TestTree, TestNode } from '../types';

/**
 * Find the parent node ID for a given node
 */
export const findParentNode = (tree: TestTree, nodeId: string): string | null => {
    for (const [parentId, node] of Object.entries(tree.nodes)) {
        if (node.children.includes(nodeId)) {
            return parentId;
        }
    }
    return null;
};

/**
 * Check if a node is in a failed branch (has failed ancestor or is failed itself)
 */
export const isNodeInFailedBranch = (tree: TestTree, nodeId: string): boolean => {
    if (tree.nodes[nodeId]?.status === 'fail') {
        return true;
    }

    let currentId: string | null = nodeId;
    while (currentId) {
        const parent = findParentNode(tree, currentId);
        if (parent && tree.nodes[parent]?.status === 'fail') {
            return true;
        }
        currentId = parent;
    }

    return false;
};

/**
 * Check if a node is a leaf (has no children)
 */
export const isLeafNode = (node: TestNode): boolean => {
    return node.children.length === 0;
};

/**
 * Calculate subtree width for layout algorithm
 */
export const calculateSubtreeWidth = (
    tree: TestTree,
    nodeId: string,
    cache: Map<string, number>
): number => {
    if (cache.has(nodeId)) {
        return cache.get(nodeId)!;
    }

    const node = tree.nodes[nodeId];
    if (!node || node.children.length === 0) {
        cache.set(nodeId, 1);
        return 1;
    }

    const childrenWidth = node.children.reduce(
        (sum, childId) => sum + calculateSubtreeWidth(tree, childId, cache),
        0
    );
    cache.set(nodeId, childrenWidth);
    return childrenWidth;
};

/**
 * Layout tree nodes recursively with proper positioning
 */
export const layoutNode = (
    tree: TestTree,
    nodeId: string,
    level: number,
    startX: number,
    widthCache: Map<string, number>,
    LEVEL_HEIGHT: number,
    HORIZONTAL_SPACING: number
): Array<{ id: string; x: number; y: number }> => {
    const positions: Array<{ id: string; x: number; y: number }> = [];
    const node = tree.nodes[nodeId];
    if (!node) return positions;

    const width = calculateSubtreeWidth(tree, nodeId, widthCache);
    const centerX = startX + (width * HORIZONTAL_SPACING) / 2;

    positions.push({
        id: nodeId,
        x: centerX,
        y: level * LEVEL_HEIGHT,
    });

    let childX = startX;
    for (const childId of node.children) {
        const childWidth = calculateSubtreeWidth(tree, childId, widthCache);
        const childPositions = layoutNode(
            tree,
            childId,
            level + 1,
            childX,
            widthCache,
            LEVEL_HEIGHT,
            HORIZONTAL_SPACING
        );
        positions.push(...childPositions);
        childX += childWidth * HORIZONTAL_SPACING;
    }

    return positions;
};
