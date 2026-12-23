const child_process = require("child_process");

child_process.exec('node --version', (error, stdout, stderr) => {
    if (error) {
        console.log("Error: " + error);
        return;
    }

    if (stderr) {
        console.log("Standard Error: " + stderr);
        return;
    }

    console.log("Standard Output: " + stdout);
});

