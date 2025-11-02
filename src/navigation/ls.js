import { readdir } from 'node:fs/promises';

export const ls = async (currentDir) => {
    try {
        const items = await readdir(currentDir, { withFileTypes: true });

        const dirs = [];
        const files = [];

        for (const item of items) {
            if (item.isDirectory()) dirs.push({ Name: item.name, Type: 'directory' });
            else files.push({ Name: item.name, Type: 'file' });
        }

        const sorted = [
            ...dirs.sort((a, b) => a.Name.localeCompare(b.Name)),
            ...files.sort((a, b) => a.Name.localeCompare(b.Name)),
        ];

        console.table(sorted);
    } catch (err) {
        console.log('Operation failed');
    }
};
