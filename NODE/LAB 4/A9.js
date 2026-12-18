const os = require('os');

const seconds = os.uptime();
const hours = seconds / 3600;

console.log("Uptime in Seconds:", seconds);
console.log("Uptime in Hours:", hours.toFixed(2));