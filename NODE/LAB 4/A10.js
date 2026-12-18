const os = require('os');

console.log("Number of CPU Cores:", os.cpus().length);

console.log("CPU Details:");
os.cpus().forEach((cpu, index) => {
    console.log("Core", index + 1, ":", cpu.model);
});

console.log("Network Details:");
console.log(os.networkInterfaces());