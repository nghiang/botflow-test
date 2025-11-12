import React from 'react';
import { TestTree, NodeStatus } from '../types';
import { getStatusIcon, getStatusBadgeColor } from '../utils/helpers';

interface ChatFlowProps {
    tree: TestTree;
    leafNodeId: string;
}

interface ChatMessage {
    nodeId: string;
    userMessage: string;
    botMessage?: string;
    status: NodeStatus;
    showBotMessage: boolean;
}

export const ChatFlow: React.FC<ChatFlowProps> = ({ tree, leafNodeId }) => {
    const buildPath = (): ChatMessage[] => {
        const findPathToRoot = (nodeId: string, path: string[] = []): string[] => {
            path.unshift(nodeId);
            if (nodeId === tree.rootNodeId) return path;

            for (const [parentId, node] of Object.entries(tree.nodes)) {
                if (node.children.includes(nodeId)) {
                    return findPathToRoot(parentId, path);
                }
            }
            return path;
        };

        const path = findPathToRoot(leafNodeId);
        const messages: ChatMessage[] = [];
        let foundFailed = false;

        for (let i = 0; i < path.length; i++) {
            if (foundFailed) break;

            const nodeId = path[i];
            const node = tree.nodes[nodeId];
            const isLastNode = i === path.length - 1;
            const botMessage = node.actualOutput || node.expectedOutput;

            const showBotMessage =
                botMessage &&
                botMessage.trim().length > 0 &&
                !(isLastNode && !node.actualOutput?.trim());

            messages.push({
                nodeId,
                userMessage: node.userMessage,
                botMessage,
                status: node.status,
                showBotMessage: !!showBotMessage
            });

            if (node.status === 'fail') foundFailed = true;
        }

        return messages;
    };

    const messages = buildPath();

    return (
        <div className="bg-gray-50" style={{ minHeight: '100vh', height: 'auto' }}>
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-10">
                <div className="max-w-4xl mx-auto px-6 py-6">
                    <h1 className="text-3xl font-bold mb-2">💬 Chat Flow Conversation</h1>
                    <p className="text-blue-100">
                        Test Case: <span className="font-semibold">{tree.name}</span>
                    </p>
                    <p className="text-sm text-blue-100 mt-1">
                        Showing conversation path from root to leaf node
                    </p>
                </div>
            </div>

            {/* Chat Container */}
            <div className="max-w-4xl mx-auto px-6 py-8 pb-12">
                <div className="bg-white rounded-lg shadow-xl p-6">
                    <div className="space-y-6">
                        {messages.map((message, index) => (
                            <div key={message.nodeId}>
                                {/* User Message - Right Side */}
                                <div className="flex justify-end mb-4">
                                    <div className="max-w-[70%]">
                                        <div className="bg-blue-500 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-md">
                                            <p className="text-sm leading-relaxed">{message.userMessage}</p>
                                        </div>
                                        <div className="text-xs text-gray-500 mt-1 text-right">
                                            User • Step {index + 1}
                                        </div>
                                    </div>
                                </div>

                                {/* Bot Message - Left Side - Only show if showBotMessage is true */}
                                {message.showBotMessage && message.botMessage && (
                                    <div className="flex justify-start mb-6">
                                        <div className="max-w-[70%]">
                                            <div className="bg-gray-200 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-3 shadow-md">
                                                <p className="text-sm leading-relaxed">{message.botMessage}</p>
                                            </div>
                                            <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                                                <span>Bot • Node: {message.nodeId}</span>
                                                <span className={`px-2 py-0.5 rounded font-semibold ${getStatusBadgeColor(message.status)}`}>
                                                    {getStatusIcon(message.status)} {message.status.toUpperCase()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Divider between conversations */}
                                {index < messages.length - 1 && (
                                    <div className="flex items-center gap-3 my-4">
                                        <div className="flex-1 border-t border-gray-300"></div>
                                        <span className="text-xs text-gray-400 font-medium">↓</span>
                                        <div className="flex-1 border-t border-gray-300"></div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* End Indicator */}
                    <div className="mt-8 text-center">
                        <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold">
                            🏁 End of Conversation
                        </div>
                    </div>
                </div>

                {/* Summary Stats */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg shadow p-4 text-center">
                        <div className="text-3xl font-bold text-blue-600">{messages.length}</div>
                        <div className="text-sm text-gray-600 mt-1">Total Steps</div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4 text-center">
                        <div className="text-3xl font-bold text-green-600">
                            {messages.filter(m => m.status === 'pass').length}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">Passed</div>
                    </div>
                    <div className="bg-white rounded-lg shadow p-4 text-center">
                        <div className="text-3xl font-bold text-red-600">
                            {messages.filter(m => m.status === 'fail').length}
                        </div>
                        <div className="text-sm text-gray-600 mt-1">Failed</div>
                    </div>
                </div>

                {/* Close Button */}
                <div className="mt-6 mb-6 text-center">
                    <button
                        onClick={() => window.close()}
                        className="px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-semibold shadow-lg"
                    >
                        Close Window
                    </button>
                </div>
            </div>
        </div>
    );
};
