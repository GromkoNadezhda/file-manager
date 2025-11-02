import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';

export const makeDir = async (currentDir, dirName) => {
    if (!dirName) throw new Error('Directory name not provided');

    const path = join(currentDir, dirName);
    await mkdir(path, { recursive: true });
    console.log(`Directory created: ${path}`);
};