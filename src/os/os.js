import {EOL, cpus,homedir , userInfo} from 'node:os';

export const osInfo = async (flag) =>{
    switch (flag) {
        case '--EOL':
            console.log(JSON.stringify(EOL));
            break;
        case '--cpus':
            const cpus = cpus();
            console.log(`Overall CPUs: ${cpus.length}`);
            console.table(cpus.map(c => ({ model: c.model, speed: c.speed / 1000 + ' GHz' })));
            break;
        case '--homedir':
            console.log(homedir());
            break;
        case '--username':
            console.log(userInfo().username);
            break;
        case '--architecture':
            console.log(process.arch);
            break;
        default:
            console.log('Invalid input');
    }
}