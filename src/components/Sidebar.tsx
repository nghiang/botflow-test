import React from 'react';
import { TestTree } from '../types';

interface SidebarProps {
    trees: TestTree[];
    selectedTreeId: string | null;
    onSelectTree: (treeId: string) => void;
    onCreateNew: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
    trees,
    selectedTreeId,
    onSelectTree,
    onCreateNew,
}) => {
    return (
        <div className="w-64 bg-gray-800 text-white p-4 overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Test Cases</h2>

            <button
                onClick={onCreateNew}
                className="w-full mb-4 p-3 bg-green-600 hover:bg-green-700 rounded-lg transition-colors font-semibold text-sm flex items-center justify-center gap-2"
            >
                <span>➕</span>
                <span>Create New Test Case</span>
            </button>

            <div className="space-y-2">
                {trees.map((tree) => (
                    <button
                        key={tree.id}
                        onClick={() => onSelectTree(tree.id)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${selectedTreeId === tree.id
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-700 hover:bg-gray-600'
                            }`}
                    >
                        <div className="font-semibold text-sm">{tree.name}</div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default Sidebar;
