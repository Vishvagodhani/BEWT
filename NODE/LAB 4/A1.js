//path ek modual che
const path = require('path');

console.log("Directory Name:", __dirname);
console.log("File Name:", __filename);
console.log("File Extension:", path.extname(__filename));
console.log("Full Path:", path.resolve(__filename));