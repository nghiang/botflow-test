export type NodeStatus = 'pass' | 'fail' | 'not-tested';

export interface TestNode {
    id: string;
    userMessage: string;
    expectedOutput: string;
    evaluationCriteria: string;
    actualOutput?: string;
    status: NodeStatus;
    children: string[]; // IDs of child nodes
}

export interface TestTree {
    id: string;
    name: string;
    nodes: Record<string, TestNode>;
    rootNodeId: string;
}

export interface FlowNode {
    id: string;
    type: string;
    position: { x: number; y: number };
    data: TestNode;
}
