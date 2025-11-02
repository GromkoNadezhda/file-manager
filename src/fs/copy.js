import { join, basename } from 'node:path';
import {createReadStream, createWriteStream} from "node:fs";

export const copy = async (srcPath, destPath) => {
    return new Promise((resolve, reject) => {
        const fileName = basename(srcPath);
        const fullDestPath = join(destPath, fileName);
        const rs = createReadStream(srcPath);
        const ws = createWriteStream(fullDestPath);
        rs.pipe(ws);
        rs.on('error', reject);
        ws.on('finish', () => resolve());
        ws.on('error', reject);
    });
};
