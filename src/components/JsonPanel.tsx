import React, { useState } from 'react';
import { TestTree } from '../types';
import { exportTreeToExcel, exportFilteredToExcel } from '../excelExport';

interface JsonPanelProps {
    tree: TestTree | null;
    onExport: () => void;
    onImport: (data: TestTree) => void;
}

const ExportButton: React.FC<{
    onClick: () => void;
    label: string;
    className?: string;
}> = ({ onClick, label, className = '' }) => (
    <button
        onClick={onClick}
        className={`w-full py-2 px-3 text-sm font-semibold rounded ${className}`}
    >
        {label}
    </button>
);

const JsonPanel: React.FC<JsonPanelProps> = ({ tree, onExport, onImport }) => {
    const [importText, setImportText] = useState('');
    const [showImport, setShowImport] = useState(false);
    const [showExportOptions, setShowExportOptions] = useState(false);

    const handleImport = () => {
        try {
            const parsed = JSON.parse(importText);
            onImport(parsed);
            setImportText('');
            setShowImport(false);
            alert('Tree imported successfully!');
        } catch {
            alert('Invalid JSON format');
        }
    };

    const handleExcelExport = (filter?: { onlyFailed?: boolean; onlyPassed?: boolean }) => {
        if (!tree) {
            alert('Please select a test case first');
            return;
        }
        filter ? exportFilteredToExcel(tree, filter) : exportTreeToExcel(tree);
        setShowExportOptions(false);
    };

    return (
        <div className="w-96 bg-gray-50 border-l border-gray-300 p-4 overflow-y-auto flex flex-col">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Export & View</h2>

            <div className="mb-4 space-y-2">
                {/* Excel Export Button */}
                <button
                    onClick={() => setShowExportOptions(!showExportOptions)}
                    disabled={!tree}
                    className={`w-full py-2 px-4 font-semibold rounded ${tree
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                        : 'bg-gray-400 text-gray-200 cursor-not-allowed'
                        }`}
                    title="Export to Excel with Session IDs and Order IDs"
                >
                    📊 Export to Excel
                </button>

                {/* Excel Export Options */}
                {showExportOptions && tree && (
                    <div className="p-3 bg-white border border-gray-300 rounded space-y-2">
                        <ExportButton
                            onClick={() => handleExcelExport()}
                            label="Export All Sessions"
                            className="bg-emerald-500 hover:bg-emerald-600 text-white"
                        />
                        <ExportButton
                            onClick={() => handleExcelExport({ onlyFailed: true })}
                            label="Export Failed Only ❌"
                            className="bg-red-500 hover:bg-red-600 text-white"
                        />
                        <ExportButton
                            onClick={() => handleExcelExport({ onlyPassed: true })}
                            label="Export Passed Only ✅"
                            className="bg-green-500 hover:bg-green-600 text-white"
                        />
                    </div>
                )}

                {/* JSON Export/Import */}
                <div className="flex gap-2">
                    <button
                        onClick={onExport}
                        className="flex-1 py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded text-sm"
                    >
                        Export JSON
                    </button>
                    <button
                        onClick={() => setShowImport(!showImport)}
                        className="flex-1 py-2 px-4 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded text-sm"
                    >
                        Import JSON
                    </button>
                </div>
            </div>

            {showImport && (
                <div className="mb-4 p-3 bg-white border border-gray-300 rounded">
                    <textarea
                        value={importText}
                        onChange={(e) => setImportText(e.target.value)}
                        placeholder="Paste JSON here..."
                        className="w-full p-2 border border-gray-300 rounded mb-2 resize-none"
                        rows={8}
                    />
                    <button
                        onClick={handleImport}
                        className="w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded"
                    >
                        Import
                    </button>
                </div>
            )}

        </div>
    );
};

export default JsonPanel;
