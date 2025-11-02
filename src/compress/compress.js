import { createReadStream, createWriteStream } from 'node:fs';
import { createBrotliCompress } from 'node:zlib';

export const compressFile = async (srcPath, destPath)=> {
    return new Promise((resolve, reject) => {
        const rs = createReadStream(srcPath);
        const ws = createWriteStream(destPath);
        const brotli = createBrotliCompress();

        rs.pipe(brotli).pipe(ws);

        ws.on('finish', ()=>resolve());
        rs.on('error', reject);
        ws.on('error', reject);
    });
}