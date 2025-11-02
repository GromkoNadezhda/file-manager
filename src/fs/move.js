import { copy } from './copy.js';
import { rm } from './rm.js';

export const move = async (srcPath, destPath)=> {
    await copy(srcPath, destPath);
    await rm(srcPath);
}