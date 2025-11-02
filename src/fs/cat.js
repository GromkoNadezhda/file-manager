import { createReadStream } from 'node:fs';

export const cat = async (filePath)=> {
    return new Promise((resolve, reject) => {
        const stream = createReadStream(filePath, { encoding: 'utf-8' });
        stream.on('data', chunk => process.stdout.write(chunk));
        stream.on('end', () => resolve());
        stream.on('error', reject);
    });
}