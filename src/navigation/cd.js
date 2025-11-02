import {existsSync, lstatSync } from 'node:fs'
import {isAbsolute, resolve} from 'node:path'

export const cd = async (currentDir, targetDir)=>{
    if (!targetDir) throw new Error('Invalid targetDir');const newDir = isAbsolute(targetDir) ? targetDir : resolve(currentDir, targetDir);

    const stat = existsSync(newDir) && lstatSync(newDir);
    if (!stat || !stat.isDirectory()) throw new Error('Target is not a directory');
    return newDir;
}