import path from "node:path";
import {existsSync} from "node:fs";

export const validatePath =(currentDir, inputPath)=>{
    if (!inputPath) throw new Error('Invalid input path');

    const fullPath = path.isAbsolute(inputPath) ? inputPath : path.resolve(currentDir, inputPath);

    if (!existsSync(fullPath)) throw  new Error('Invalid input path');

    return fullPath;
}