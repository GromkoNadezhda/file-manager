import {rename} from 'node:fs/promises';
import {join, dirname} from 'node:path';

export const  rn = async (oldPath, newName)=> {
    if (!oldPath || !newName) throw new Error('Old path or new name missing');

    const newPath = join(dirname(oldPath), newName);
    await rename(oldPath, newPath);
}