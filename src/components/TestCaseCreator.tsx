import React, { useState } from 'react';
import { TestTree, TestNode } from '../types';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
} from './ui/dialog';

interface TestCaseCreatorProps {
    open: boolean;
    onCreateTestCase: (testCase: TestTree) => void;
    onCancel: () => void;
}

export const TestCaseCreator: React.FC<TestCaseCreatorProps> = ({ open, onCreateTestCase, onCancel }) => {
    const [testCaseName, setTestCaseName] = useState('');
    const [nodes, setNodes] = useState<Record<string, TestNode>>({
        'node1': {
            id: 'node1',
            userMessage: '',
            expectedOutput: '',
            actualOutput: '',
            evaluationCriteria: '',
            status: 'not-tested',
            children: []
        }
    });
    const [rootNodeId] = useState('node1');
    const [currentEditingNodeId, setCurrentEditingNodeId] = useState<string | null>('node1');

    const updateNode = (nodeId: string, updates: Partial<TestNode>) => {
        setNodes(prev => ({
            ...prev,
            [nodeId]: { ...prev[nodeId], ...updates }
        }));
    };

    const addChildNode = (parentId: string) => {
        const newNodeId = `node${Date.now()}`;
        const newNode: TestNode = {
            id: newNodeId,
            userMessage: '',
            expectedOutput: '',
            actualOutput: '',
            evaluationCriteria: '',
            status: 'not-tested',
            children: []
        };

        setNodes(prev => ({
            ...prev,
            [newNodeId]: newNode,
            [parentId]: {
                ...prev[parentId],
                children: [...prev[parentId].children, newNodeId]
            }
        }));

        setCurrentEditingNodeId(newNodeId);
    };

    const deleteNode = (nodeId: string) => {
        if (nodeId === rootNodeId) {
            alert('Cannot delete root node');
            return;
        }

        setNodes(prev => {
            const newNodes = { ...prev };

            // Remove node from its parent's children
            Object.values(newNodes).forEach(node => {
                node.children = node.children.filter(childId => childId !== nodeId);
            });

            // Recursively delete node and all its descendants
            const deleteRecursive = (id: string) => {
                const node = newNodes[id];
                if (node) {
                    node.children.forEach(childId => deleteRecursive(childId));
                    delete newNodes[id];
                }
            };
            deleteRecursive(nodeId);

            return newNodes;
        });

        if (currentEditingNodeId === nodeId) {
            setCurrentEditingNodeId(rootNodeId);
        }
    };

    const handleCreate = () => {
        if (!testCaseName.trim()) {
            alert('Please enter a test case name');
            return;
        }

        const rootNode = nodes[rootNodeId];
        if (!rootNode.userMessage.trim() || !rootNode.expectedOutput.trim()) {
            alert('Please fill in at least the root node User Message and Expected Output');
            return;
        }

        const newTestCase: TestTree = {
            id: `test${Date.now()}`,
            name: testCaseName,
            nodes: nodes,
            rootNodeId: rootNodeId
        };

        onCreateTestCase(newTestCase);
    };

    const renderNodeTree = (nodeId: string, level: number = 0): React.ReactNode => {
        const node = nodes[nodeId];
        if (!node) return null;
        const isEditing = currentEditingNodeId === node.id;
        const hasChildren = node.children.length > 0;

        return (
            <div key={node.id} style={{ marginLeft: `${level * 20}px` }} className="mb-2">
                <div className={`border rounded p-2 ${isEditing ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}>
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <span className="font-bold text-sm">{node.id}</span>
                            {hasChildren && <span className="text-xs text-gray-500">({node.children.length} children)</span>}
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentEditingNodeId(node.id)}
                                className="text-xs px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                            >
                                ✏️ Edit
                            </button>
                            <button
                                onClick={() => addChildNode(node.id)}
                                className="text-xs px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                            >
                                ➕ Add Child
                            </button>
                            {node.id !== rootNodeId && (
                                <button
                                    onClick={() => deleteNode(node.id)}
                                    className="text-xs px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                                >
                                    🗑️ Delete
                                </button>
                            )}
                        </div>
                    </div>

                    {isEditing && (
                        <div className="mt-2 space-y-2">
                            <div>
                                <label className="block text-xs font-semibold mb-1">User Message:</label>
                                <textarea
                                    value={node.userMessage}
                                    onChange={(e) => updateNode(node.id, { userMessage: e.target.value })}
                                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                    rows={2}
                                    placeholder="What the user says..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold mb-1">Expected Output:</label>
                                <textarea
                                    value={node.expectedOutput}
                                    onChange={(e) => updateNode(node.id, { expectedOutput: e.target.value })}
                                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                    rows={2}
                                    placeholder="What the bot should respond..."
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold mb-1">Evaluation Criteria:</label>
                                <input
                                    type="text"
                                    value={node.evaluationCriteria}
                                    onChange={(e) => updateNode(node.id, { evaluationCriteria: e.target.value })}
                                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                    placeholder="What makes the response good..."
                                />
                            </div>

                        </div>
                    )}

                    {!isEditing && (
                        <div className="mt-2 text-xs text-gray-600">
                            <div><strong>User:</strong> {node.userMessage || <em className="text-gray-400">Not set</em>}</div>
                            <div><strong>Bot:</strong> {node.expectedOutput || <em className="text-gray-400">Not set</em>}</div>
                            {node.evaluationCriteria && <div><strong>Criteria:</strong> {node.evaluationCriteria}</div>}
                            <div><strong>Status:</strong> <span className={`font-semibold ${node.status === 'pass' ? 'text-green-600' :
                                node.status === 'fail' ? 'text-red-600' :
                                    'text-gray-500'
                                }`}>{node.status.toUpperCase()}</span></div>
                        </div>
                    )}
                </div>

                {node.children.length > 0 && (
                    <div className="mt-1">
                        {node.children.map(childId => renderNodeTree(childId, level + 1))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <Dialog open={open} onOpenChange={onCancel}>
            <DialogContent className="max-w-6xl h-[90vh] flex flex-col p-0">
                <DialogHeader className="border-b px-6 py-4">
                    <DialogTitle className="text-2xl font-bold text-gray-800">Create New Test Case</DialogTitle>
                    <DialogDescription className="mt-3">
                        <label className="block text-sm font-semibold mb-1 text-gray-700">Test Case Name:</label>
                        <input
                            type="text"
                            value={testCaseName}
                            onChange={(e) => setTestCaseName(e.target.value)}
                            className="w-full border border-gray-300 rounded px-3 py-2"
                            placeholder="e.g., English Course Sales - Age 8"
                            autoFocus
                        />
                    </DialogDescription>
                </DialogHeader>

                {/* Content - Scrollable */}
                <div className="flex-1 overflow-y-auto px-6 py-4">
                    <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
                        <p className="text-sm text-blue-800">
                            💡 <strong>Tip:</strong> Start by filling in the root node (first message), then add child nodes to create different conversation branches.
                            Click "Edit" to modify a node, "Add Child" to create branches, and "Delete" to remove nodes.
                        </p>
                    </div>

                    <h3 className="text-lg font-semibold mb-3 text-gray-700">Conversation Tree:</h3>
                    {renderNodeTree(rootNodeId)}
                </div>

                <DialogFooter className="border-t px-6 py-4">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-100"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleCreate}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                    >
                        ✅ Create Test Case
                    </button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};
