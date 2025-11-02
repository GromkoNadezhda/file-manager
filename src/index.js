import * as os from 'node:os';
import * as readline from 'node:readline';
import { printWelcome, printGoodbye, printCurrentDir, printInvalidInput, printOperationFail } from './utils/messages.js';
import { up } from './navigation/up.js';
import { cd } from './navigation/cd.js';
import { ls } from './navigation/ls.js';
import { cat } from './fs/cat.js';
import { add } from './fs/add.js';
import { rn } from './fs/rn.js';
import { copy } from './fs/copy.js';
import { move } from './fs/move.js';
import { rm } from './fs/rm.js';
import { makeDir } from './fs/mkdir.js';
import { calcHash } from './hash/hash.js';
import { osInfo } from './os/os.js';
import { compressFile } from './compress/compress.js';
import { decompressFile } from './compress/decompress.js';
import { validatePath } from './utils/paths.js';

const usernameArg = process.argv.find(arg => arg.startsWith('--username='));
const username = usernameArg ? usernameArg.split('=')[1] : 'Anonymous';

let currentDir = os.homedir();

printWelcome(username);
printCurrentDir(currentDir);

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: '> '
});
rl.prompt();

rl.on('line', async (input) => {
    const [command, ...args] = input.trim().split(/\s+/);

    try {
        switch (command) {
            case '.exit':
                exitProgram();
                return;

            case 'up':
                currentDir = up(currentDir);
                break;

            case 'cd':
                currentDir = await cd(currentDir, args[0]);
                break;

            case 'ls':
                await ls(currentDir);
                break;

            case 'cat':
                await cat(validatePath(currentDir, args[0]));
                break;

            case 'add':
                await add(currentDir, args[0]);
                break;

            case 'mkdir':
                await makeDir(currentDir, args[0]);
                break;

            case 'rn':
                await rn(validatePath(currentDir, args[0]), args[1]);
                break;

            case 'cp':
                await copy(validatePath(currentDir, args[0]), validatePath(currentDir, args[1]));
                break;

            case 'mv':
                await move(validatePath(currentDir, args[0]), validatePath(currentDir, args[1]));
                break;

            case 'rm':
                await rm(validatePath(currentDir, args[0]));
                break;

            case 'hash':
                await calcHash(validatePath(currentDir, args[0]));
                break;

            case 'os':
                await osInfo(args[0]);
                break;

            case 'compress':
                await compressFile(validatePath(currentDir, args[0]), validatePath(currentDir, args[1]));
                break;

            case 'decompress':
                await decompressFile(validatePath(currentDir, args[0]), validatePath(currentDir, args[1]));
                break;

            case '':
                break;

            default:
                printInvalidInput();
        }
    } catch (err) {
        printOperationFail();
    }

    printCurrentDir(currentDir);
    rl.prompt();
});

rl.on('SIGINT', exitProgram);

function exitProgram() {
    printGoodbye(username);
    process.exit(0);
}