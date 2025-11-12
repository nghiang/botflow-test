import React, { useCallback, useMemo, useRef } from 'react';
import {
    ReactFlow,
    Node,
    Edge,
    addEdge,
    Connection,
    useNodesState,
    useEdgesState,
    Controls,
    Background,
    BackgroundVariant,
    useReactFlow,
    ReactFlowProvider,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import TestNodeComponent from './TestNodeComponent';
import { TestTree, TestNode } from '../types';
import { isNodeInFailedBranch, isLeafNode, layoutNode } from '../utils/treeUtils';

interface TreeEditorProps {
    tree: TestTree | null;
    onTreeUpdate: (tree: TestTree) => void;
}

const nodeTypes = {
    testNode: TestNodeComponent,
};

const LEVEL_HEIGHT = 300;
const HORIZONTAL_SPACING = 450;

const TreeEditorContent: React.FC<TreeEditorProps> = ({ tree, onTreeUpdate }) => {
    const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);
    const { fitView } = useReactFlow();
    const treeIdRef = useRef<string | null>(null);

    const handleOpenChat = useCallback(
        (nodeId: string) => {
            if (!tree) return;

            // Encode tree data in URL
            const treeData = encodeURIComponent(JSON.stringify({ tree, leafNodeId: nodeId }));
            const chatUrl = `${window.location.origin}${window.location.pathname}#/chat?data=${treeData}`;

            // Open in new tab
            window.open(chatUrl, '_blank');
        },
        [tree]
    );

    const handleNodeUpdate = useCallback(
        (id: string, field: keyof TestNode, value: string) => {
            if (!tree) return;

            const updatedTree = {
                ...tree,
                nodes: {
                    ...tree.nodes,
                    [id]: {
                        ...tree.nodes[id],
                        [field]: value,
                    },
                },
            };

            onTreeUpdate(updatedTree);
        },
        [tree, onTreeUpdate]
    );

    const handleAddChild = useCallback(
        (parentId: string) => {
            if (!tree) return;

            const newNodeId = `node${Date.now()}`;
            const newNode: TestNode = {
                id: newNodeId,
                userMessage: 'New user message',
                expectedOutput: 'Expected bot response',
                evaluationCriteria: 'Criteria for evaluation',
                actualOutput: '',
                status: 'not-tested',
                children: [],
            };

            const updatedTree: TestTree = {
                ...tree,
                nodes: {
                    ...tree.nodes,
                    [newNodeId]: newNode,
                    [parentId]: {
                        ...tree.nodes[parentId],
                        children: [...tree.nodes[parentId].children, newNodeId],
                    },
                },
            };

            onTreeUpdate(updatedTree);
        },
        [tree, onTreeUpdate]
    );

    const handleDeleteNode = useCallback(
        (nodeId: string) => {
            if (!tree || nodeId === tree.rootNodeId) {
                alert('Cannot delete root node');
                return;
            }

            // Find parent and remove reference
            let parentId: string | null = null;
            for (const [id, node] of Object.entries(tree.nodes)) {
                if (node.children.includes(nodeId)) {
                    parentId = id;
                    break;
                }
            }

            if (!parentId) return;

            // Remove node and all its descendants
            const nodesToRemove = new Set<string>();
            const queue = [nodeId];
            while (queue.length > 0) {
                const currentId = queue.shift()!;
                nodesToRemove.add(currentId);
                const node = tree.nodes[currentId];
                if (node) {
                    queue.push(...node.children);
                }
            }

            const newNodes = { ...tree.nodes };
            nodesToRemove.forEach((id) => delete newNodes[id]);

            // Update parent's children
            newNodes[parentId] = {
                ...newNodes[parentId],
                children: newNodes[parentId].children.filter((id) => id !== nodeId),
            };

            const updatedTree: TestTree = {
                ...tree,
                nodes: newNodes,
            };

            onTreeUpdate(updatedTree);
        },
        [tree, onTreeUpdate]
    );

    // Convert tree structure to React Flow nodes and edges
    const { initialNodes, initialEdges } = useMemo(() => {
        if (!tree) {
            return { initialNodes: [], initialEdges: [] };
        }

        const nodes: Node[] = [];
        const edges: Edge[] = [];
        const widthCache = new Map<string, number>();

        const positions = layoutNode(
            tree,
            tree.rootNodeId,
            0,
            0,
            widthCache,
            LEVEL_HEIGHT,
            HORIZONTAL_SPACING
        );

        positions.forEach(({ id, x, y }) => {
            const testNode = tree.nodes[id];
            if (!testNode) return;

            const isFaded = isNodeInFailedBranch(tree, id);
            const isLeaf = isLeafNode(testNode);

            nodes.push({
                id,
                type: 'testNode',
                position: { x, y },
                data: {
                    ...testNode,
                    onUpdate: handleNodeUpdate,
                    onAddChild: handleAddChild,
                    onDelete: handleDeleteNode,
                    onOpenChat: handleOpenChat,
                    isFaded,
                    isLeaf,
                },
            });

            testNode.children.forEach((childId) => {
                edges.push({
                    id: `${id}-${childId}`,
                    source: id,
                    target: childId,
                    type: 'smoothstep',
                    animated: testNode.status === 'pass',
                    style: { strokeWidth: 3, stroke: '#6b7280' },
                });
            });
        });

        return { initialNodes: nodes, initialEdges: edges };
    }, [tree, handleNodeUpdate, handleAddChild, handleDeleteNode, handleOpenChat]);
    // Update nodes and edges when tree changes, but preserve viewport position
    React.useEffect(() => {
        const isNewTree = tree && tree.id !== treeIdRef.current;

        setNodes((currentNodes) => {
            // Create a map of current node positions
            const currentPositions = new Map(
                currentNodes.map(node => [node.id, node.position])
            );

            // Update nodes but preserve their positions if they already exist
            return initialNodes.map(node => ({
                ...node,
                position: currentPositions.get(node.id) || node.position
            }));
        });
        setEdges(initialEdges);

        // Fit view only when switching to a new tree
        if (isNewTree && tree) {
            treeIdRef.current = tree.id;
            setTimeout(() => {
                fitView({ padding: 0.2, duration: 300 });
            }, 0);
        }
    }, [initialNodes, initialEdges, setNodes, setEdges, tree, fitView]);

    const onConnect = useCallback(
        (params: Connection) => setEdges((eds: Edge[]) => addEdge(params, eds)),
        [setEdges]
    );

    if (!tree) {
        return (
            <div className="flex-1 flex items-center justify-center bg-gray-100">
                <p className="text-xl text-gray-500">Select a test case to begin</p>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-white">
            <div className="bg-gray-800 text-white p-4 flex items-center justify-between">
                <h1 className="text-2xl font-bold">{tree.name}</h1>
                <button
                    disabled
                    className="py-2 px-6 bg-gray-600 text-gray-400 font-semibold rounded cursor-not-allowed"
                    title="Test execution is disabled in mock mode"
                >
                    Run Test (Mock Mode)
                </button>
            </div>
            <div className="flex-1">
                <ReactFlow
                    nodes={nodes}
                    edges={edges}
                    onNodesChange={onNodesChange}
                    onEdgesChange={onEdgesChange}
                    onConnect={onConnect}
                    nodeTypes={nodeTypes}
                    fitView
                    minZoom={0.1}
                    maxZoom={1.5}
                >
                    <Background variant={BackgroundVariant.Dots} gap={16} size={1} />
                    <Controls />
                </ReactFlow>
            </div>
        </div>
    );
};

// Wrapper component to provide ReactFlowProvider
const TreeEditor: React.FC<TreeEditorProps> = (props) => {
    return (
        <ReactFlowProvider>
            <TreeEditorContent {...props} />
        </ReactFlowProvider>
    );
};

export default TreeEditor;
