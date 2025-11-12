import React, { useState, useCallback, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TreeEditor from './components/TreeEditor';
import JsonPanel from './components/JsonPanel';
import { TestCaseCreator } from './components/TestCaseCreator';
import { ChatFlow } from './components/ChatFlow';
import { mockTrees } from './mockData';
import { TestTree } from './types';
import { downloadJSON, sanitizeFileName } from './utils/helpers';
import './App.css';

function App() {
    const [trees, setTrees] = useState<TestTree[]>(mockTrees);
    const [selectedTreeId, setSelectedTreeId] = useState<string | null>(mockTrees[0]?.id || null);
    const [showCreator, setShowCreator] = useState(false);
    const [chatFlowData, setChatFlowData] = useState<{ tree: TestTree; leafNodeId: string } | null>(null);

    const selectedTree = trees.find((t) => t.id === selectedTreeId) || null;

    const handleTreeUpdate = useCallback((updatedTree: TestTree) => {
        setTrees((prevTrees) =>
            prevTrees.map((t) => (t.id === updatedTree.id ? updatedTree : t))
        );
    }, []);

    const handleExport = useCallback(() => {
        if (!selectedTree) return;
        downloadJSON(selectedTree, sanitizeFileName(selectedTree.name));
    }, [selectedTree]);

    const handleImport = useCallback((importedTree: TestTree) => {
        setTrees((prevTrees) => {
            const existingIndex = prevTrees.findIndex((t) => t.id === importedTree.id);
            if (existingIndex >= 0) {
                const updated = [...prevTrees];
                updated[existingIndex] = importedTree;
                return updated;
            }
            return [...prevTrees, importedTree];
        });
        setSelectedTreeId(importedTree.id);
    }, []);

    const handleCreateTestCase = useCallback((newTestCase: TestTree) => {
        setTrees((prevTrees) => [...prevTrees, newTestCase]);
        setSelectedTreeId(newTestCase.id);
        setShowCreator(false);
    }, []);

    // Check if this is a chat flow page - AFTER ALL HOOKS
    useEffect(() => {
        const hash = window.location.hash;
        if (hash.startsWith('#/chat?data=')) {
            const dataParam = hash.substring('#/chat?data='.length);
            try {
                const decoded = JSON.parse(decodeURIComponent(dataParam));
                setChatFlowData(decoded);
            } catch (e) {
                console.error('Failed to parse chat flow data:', e);
            }
        }
    }, []);

    // If this is a chat flow page, only render the chat
    if (chatFlowData) {
        return <ChatFlow tree={chatFlowData.tree} leafNodeId={chatFlowData.leafNodeId} />;
    }

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar
                trees={trees}
                selectedTreeId={selectedTreeId}
                onSelectTree={(id) => {
                    setSelectedTreeId(id);
                    setShowCreator(false);
                }}
                onCreateNew={() => setShowCreator(true)}
            />
            <TreeEditor tree={selectedTree} onTreeUpdate={handleTreeUpdate} />
            <JsonPanel
                tree={selectedTree}
                onExport={handleExport}
                onImport={handleImport}
            />
            <TestCaseCreator
                open={showCreator}
                onCreateTestCase={handleCreateTestCase}
                onCancel={() => setShowCreator(false)}
            />
        </div>
    );
}

export default App;
