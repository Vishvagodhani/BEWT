const { spawn } = require("child_process");

const ls = spawn('cmd', ['/c', 'dir']);

ls.stdout.on('data', (data) => {
    console.log(data.toString());
});

ls.stderr.on('data', (data) => {
    console.log(data.toString());
});