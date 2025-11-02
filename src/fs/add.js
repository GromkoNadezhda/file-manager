import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';

export const add = async (currentDir, fileName) => {
    if (!fileName) throw new Error('No file name provided');

    const fullPath = join(currentDir, fileName);
    await writeFile(fullPath, '');
};
