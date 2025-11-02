import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';

export const  calcHash= async (filePath)=> {
    return new Promise((resolve, reject) => {
        const hash = createHash('sha256');
        const stream = createReadStream(filePath);

        stream.on('data', chunk => hash.update(chunk));
        stream.on('end', () => {
            console.log(hash.digest('hex'));
            resolve();
        });
        stream.on('error', reject);
    });
}