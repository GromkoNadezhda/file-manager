import {dirname} from 'node:path'
import {existsSync} from 'node:fs'

export const up = (currentDir)=>{
    const parent = dirname(currentDir);

    if(parent === currentDir || !existsSync(parent)) return currentDir;

    return parent;
}