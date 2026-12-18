const path = require('path');

const p1 = "/lab4";
const p2 = "D:/SEM 4/BEWT/NODE/LAB 4/A4.js";
const p3 = "D:\SEM 4\BEWT\NODE\LAB 4\A4.js";

console.log("Path 1:", path.isAbsolute(p1));
console.log("Path 2:", path.isAbsolute(p2));
console.log("Path 3:", path.isAbsolute(p3));