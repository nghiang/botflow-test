import * as XLSX from 'xlsx';
import { TestTree, TestNode } from './types';

interface SessionRow {
    node: string;
    sessionId: number;
    orderId: number;
    userInput: string;
    expectedOutput: string;
    actualOutput: string;
    evaluationCriteria: string;
    status: string;
}

/**
 * Extract all conversation paths (sessions) from root to leaf nodes
 * Each path represents one complete conversation flow
 */
function extractAllSessions(tree: TestTree): SessionRow[] {
    const allSessions: SessionRow[][] = []; // Store complete sessions separately

    /**
     * DFS traversal to find all paths from root to leaves
     * @param nodeId - Current node ID
     * @param currentPath - Path taken so far (nodes only, no session ID yet)
     * @param orderId - Current order in the path
     */
    function traversePath(nodeId: string, currentPath: { nodeId: string; node: TestNode; orderId: number }[], orderId: number) {
        const node = tree.nodes[nodeId];
        if (!node) return;

        // Add current node to path
        const newPath = [...currentPath, { nodeId, node, orderId }];

        // If this is a leaf node (no children), save the complete session
        if (!node.children || node.children.length === 0) {
            // This is the end of a conversation path - store it
            allSessions.push(newPath.map(item => ({
                node: item.nodeId,
                sessionId: 0, // Will be assigned later
                orderId: item.orderId,
                userInput: item.node.userMessage,
                expectedOutput: item.node.expectedOutput,
                actualOutput: item.node.actualOutput || '',
                evaluationCriteria: item.node.evaluationCriteria,
                status: item.node.status,
            })));
            return;
        }

        // If node has children, explore each child recursively
        node.children.forEach((childId) => {
            traversePath(childId, newPath, orderId + 1);
        });
    }

    // Start traversal from root node
    traversePath(tree.rootNodeId, [], 1);

    // Now assign session IDs in ascending order to each complete session
    const rows: SessionRow[] = [];
    allSessions.forEach((session, index) => {
        const sessionId = index + 1; // Session IDs start from 1
        session.forEach(row => {
            row.sessionId = sessionId;
            rows.push(row);
        });
    });

    return rows;
}

/**
 * Export tree to Excel file
 * Creates a table with all conversation sessions
 */
export function exportTreeToExcel(tree: TestTree, filename?: string) {
    // Extract all sessions
    const sessions = extractAllSessions(tree);

    if (sessions.length === 0) {
        alert('No data to export');
        return;
    }

    // Prepare data for Excel with proper column headers
    const excelData = sessions.map(row => ({
        'Node': row.node,
        'Session ID': row.sessionId,
        'Order ID': row.orderId,
        'User Input': row.userInput,
        'Expected Output': row.expectedOutput,
        'Actual Output': row.actualOutput,
        'Evaluation Criteria': row.evaluationCriteria,
        'Status': row.status.toUpperCase(),
    }));

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelData);

    // Set column widths for better readability
    worksheet['!cols'] = [
        { wch: 15 },  // Node
        { wch: 12 },  // Session ID
        { wch: 10 },  // Order ID
        { wch: 40 },  // User Input
        { wch: 50 },  // Expected Output
        { wch: 50 },  // Actual Output
        { wch: 40 },  // Evaluation Criteria
        { wch: 12 },  // Status
    ];

    // Create workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Conversation Sessions');

    // Add summary sheet
    const summaryData = generateSummary(sessions, tree);
    const summarySheet = XLSX.utils.json_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');

    // Generate filename
    const exportFilename = filename || `${tree.name.replace(/[^a-z0-9]/gi, '_')}_export.xlsx`;

    // Save file
    XLSX.writeFile(workbook, exportFilename);

    console.log(`Exported ${sessions.length} rows across ${Math.max(...sessions.map(s => s.sessionId))} sessions`);
}

/**
 * Generate summary statistics for the export
 */
function generateSummary(sessions: SessionRow[], tree: TestTree): any[] {
    const totalSessions = Math.max(...sessions.map(s => s.sessionId));
    const totalNodes = sessions.length;
    const passCount = sessions.filter(s => s.status === 'pass').length;
    const failCount = sessions.filter(s => s.status === 'fail').length;
    const notTestedCount = sessions.filter(s => s.status === 'not-tested').length;

    return [
        { 'Metric': 'Test Case Name', 'Value': tree.name },
        { 'Metric': 'Total Sessions', 'Value': totalSessions },
        { 'Metric': 'Total Nodes (All Sessions)', 'Value': totalNodes },
        { 'Metric': 'Unique Nodes', 'Value': Object.keys(tree.nodes).length },
        { 'Metric': 'Pass Count', 'Value': passCount },
        { 'Metric': 'Fail Count', 'Value': failCount },
        { 'Metric': 'Not Tested Count', 'Value': notTestedCount },
        { 'Metric': 'Pass Rate', 'Value': `${((passCount / totalNodes) * 100).toFixed(1)}%` },
    ];
}

/**
 * Export all trees to a single Excel file with multiple sheets
 */
export function exportAllTreesToExcel(trees: TestTree[], filename?: string) {
    if (trees.length === 0) {
        alert('No test cases to export');
        return;
    }

    const workbook = XLSX.utils.book_new();

    trees.forEach((tree, index) => {
        const sessions = extractAllSessions(tree);

        if (sessions.length > 0) {
            const excelData = sessions.map(row => ({
                'Node': row.node,
                'Session ID': row.sessionId,
                'Order ID': row.orderId,
                'User Input': row.userInput,
                'Expected Output': row.expectedOutput,
                'Actual Output': row.actualOutput,
                'Evaluation Criteria': row.evaluationCriteria,
                'Status': row.status.toUpperCase(),
            }));

            const worksheet = XLSX.utils.json_to_sheet(excelData);

            // Set column widths
            worksheet['!cols'] = [
                { wch: 15 }, { wch: 12 }, { wch: 10 }, { wch: 40 },
                { wch: 50 }, { wch: 50 }, { wch: 40 }, { wch: 12 },
            ];

            // Sheet name (max 31 chars for Excel)
            const sheetName = `Case ${index + 1}`.substring(0, 31);
            XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
        }
    });

    // Add overall summary
    const overallSummary = trees.map((tree, index) => {
        const sessions = extractAllSessions(tree);
        const totalSessions = Math.max(...sessions.map(s => s.sessionId));
        const passCount = sessions.filter(s => s.status === 'pass').length;
        const failCount = sessions.filter(s => s.status === 'fail').length;

        return {
            'Test Case': tree.name,
            'Total Sessions': totalSessions,
            'Total Nodes': sessions.length,
            'Pass': passCount,
            'Fail': failCount,
            'Not Tested': sessions.filter(s => s.status === 'not-tested').length,
        };
    });

    const summarySheet = XLSX.utils.json_to_sheet(overallSummary);
    XLSX.utils.book_append_sheet(workbook, summarySheet, 'All Cases Summary');

    // Save file
    const exportFilename = filename || `All_Test_Cases_${Date.now()}.xlsx`;
    XLSX.writeFile(workbook, exportFilename);

    console.log(`Exported ${trees.length} test cases to Excel`);
}

/**
 * Export with filtering options
 */
export function exportFilteredToExcel(
    tree: TestTree,
    options: {
        onlyFailed?: boolean;
        onlyPassed?: boolean;
        onlyNotTested?: boolean;
        sessionIds?: number[];
    } = {}
) {
    let sessions = extractAllSessions(tree);

    // Apply filters
    if (options.onlyFailed) {
        sessions = sessions.filter(s => s.status === 'fail');
    }
    if (options.onlyPassed) {
        sessions = sessions.filter(s => s.status === 'pass');
    }
    if (options.onlyNotTested) {
        sessions = sessions.filter(s => s.status === 'not-tested');
    }
    if (options.sessionIds && options.sessionIds.length > 0) {
        sessions = sessions.filter(s => options.sessionIds!.includes(s.sessionId));
    }

    if (sessions.length === 0) {
        alert('No data matches the filter criteria');
        return;
    }

    const excelData = sessions.map(row => ({
        'Node': row.node,
        'Session ID': row.sessionId,
        'Order ID': row.orderId,
        'User Input': row.userInput,
        'Expected Output': row.expectedOutput,
        'Actual Output': row.actualOutput,
        'Evaluation Criteria': row.evaluationCriteria,
        'Status': row.status.toUpperCase(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    worksheet['!cols'] = [
        { wch: 15 }, { wch: 12 }, { wch: 10 }, { wch: 40 },
        { wch: 50 }, { wch: 50 }, { wch: 40 }, { wch: 12 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Filtered Data');

    const filterDesc = [
        options.onlyFailed && 'Failed',
        options.onlyPassed && 'Passed',
        options.onlyNotTested && 'Not Tested',
        options.sessionIds && `Sessions: ${options.sessionIds.join(', ')}`,
    ].filter(Boolean).join('_');

    XLSX.writeFile(workbook, `${tree.name}_${filterDesc || 'Filtered'}.xlsx`);
}
