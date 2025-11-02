import {unlink} from 'node:fs/promises';


export const rm = async (filePath)=> {
    await unlink(filePath);
}