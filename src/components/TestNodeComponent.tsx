import React from 'react';
import { Handle, Position } from '@xyflow/react';
import { TestNode } from '../types';
import { getStatusIcon, getStatusColor } from '../utils/helpers';

interface TestNodeComponentProps {
    data: TestNode & {
        onUpdate: (id: string, field: keyof TestNode, value: string) => void;
        onAddChild: (parentId: string) => void;
        onDelete: (id: string) => void;
        onOpenChat?: (nodeId: string) => void;
        isFaded: boolean;
        isLeaf: boolean;
    };
    id: string;
}

const InputField: React.FC<{
    label: string;
    value: string;
    onChange: (value: string) => void;
    rows?: number;
    placeholder?: string;
}> = ({ label, value, onChange, rows = 2, placeholder }) => (
    <div>
        <label className="text-xs font-semibold text-gray-600">{label}:</label>
        {rows > 1 ? (
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-2 text-sm border rounded mt-1 resize-none"
                rows={rows}
                placeholder={placeholder}
            />
        ) : (
            <input
                type="text"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full p-2 text-sm border rounded mt-1"
                placeholder={placeholder}
            />
        )}
    </div>
);

const TestNodeComponent: React.FC<TestNodeComponentProps> = ({ data, id }) => {
    const { isFaded, isLeaf, status, onUpdate, onAddChild, onDelete, onOpenChat } = data;

    return (
        <div
            className={`p-4 rounded-lg border-2 shadow-lg min-w-[320px] max-w-[400px] ${getStatusColor(status)} ${isLeaf ? 'border-4 border-purple-500' : ''
                }`}
            style={{ opacity: isFaded ? 0.4 : 1 }}
        >
            <Handle type="target" position={Position.Top} className="w-3 h-3" />

            {/* Header */}
            <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-700">
                        {getStatusIcon(status)} {status.toUpperCase()}
                    </span>
                    {isLeaf && (
                        <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded font-semibold">
                            🏁 LEAF
                        </span>
                    )}
                </div>
                <button
                    onClick={() => onDelete(id)}
                    className="text-red-500 hover:text-red-700 font-bold"
                    title="Delete Node"
                >
                    🗑️
                </button>
            </div>

            {/* Input Fields */}
            <div className="space-y-2">
                <InputField
                    label="User Message"
                    value={data.userMessage}
                    onChange={(val) => onUpdate(id, 'userMessage', val)}
                    rows={2}
                />
                <InputField
                    label="Expected Output"
                    value={data.expectedOutput}
                    onChange={(val) => onUpdate(id, 'expectedOutput', val)}
                    rows={3}
                />
                <InputField
                    label="Evaluation Criteria"
                    value={data.evaluationCriteria}
                    onChange={(val) => onUpdate(id, 'evaluationCriteria', val)}
                    rows={1}
                />
                <InputField
                    label="Actual Output"
                    value={data.actualOutput || ''}
                    onChange={(val) => onUpdate(id, 'actualOutput', val)}
                    rows={3}
                    placeholder="(Optional)"
                />
            </div>

            {/* Action Buttons */}
            <div className="mt-3 pt-3 border-t border-gray-300 space-y-2">
                <button
                    onClick={() => onAddChild(id)}
                    className="w-full py-2 px-3 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded"
                >
                    + Add Child Node
                </button>
                {isLeaf && onOpenChat && (
                    <button
                        onClick={() => onOpenChat(id)}
                        className="w-full py-2 px-3 bg-purple-500 hover:bg-purple-600 text-white text-sm font-semibold rounded flex items-center justify-center gap-2"
                    >
                        💬 Open Chat Flow
                    </button>
                )}
            </div>

            <Handle type="source" position={Position.Bottom} className="w-3 h-3" />
        </div>
    );
};

export default TestNodeComponent;
