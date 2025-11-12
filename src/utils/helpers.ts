import { TestNode } from '../types';

export const getStatusIcon = (status: TestNode['status']) => {
    switch (status) {
        case 'pass': return '✅';
        case 'fail': return '❌';
        case 'not-tested': return '⏳';
    }
};

export const getStatusColor = (status: TestNode['status']) => {
    switch (status) {
        case 'pass': return 'bg-green-100 border-green-400 text-green-700';
        case 'fail': return 'bg-red-100 border-red-400 text-red-700';
        case 'not-tested': return 'bg-gray-100 border-gray-400 text-gray-700';
    }
};

export const getStatusBadgeColor = (status: TestNode['status']) => {
    switch (status) {
        case 'pass': return 'bg-green-100 text-green-700';
        case 'fail': return 'bg-red-100 text-red-700';
        case 'not-tested': return 'bg-gray-100 text-gray-700';
    }
};

export const sanitizeFileName = (name: string) =>
    name.replace(/[^a-z0-9]/gi, '_');

export const downloadJSON = (data: any, filename: string) => {
    const dataStr = JSON.stringify(data, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};
