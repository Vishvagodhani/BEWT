const os = require('os');

const total = os.totalmem() / (1024 ** 3);
const free = os.freemem() / (1024 ** 3);

console.log("Total Memory:", total);
console.log("Free Memory:", free);