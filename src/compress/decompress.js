import { createReadStream, createWriteStream } from 'node:fs';
import { createBrotliDecompress } from 'node:zlib';


export const decompressFile = async (srcPath, destPath) =>{
    return new Promise((resolve, reject) => {
        const rs = createReadStream(srcPath);
        const ws = createWriteStream(destPath);
        const brotli = createBrotliDecompress();


        rs.pipe(brotli).pipe(ws);


        ws.on('finish', ()=>resolve());
        rs.on('error', reject);
        ws.on('error', reject);
    });
}