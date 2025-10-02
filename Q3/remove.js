// Q3 - File Module: Remove Log files and Logs directory
// Student: 101421575

const fs = require("fs");
const path = require("path");

const logsDir = path.join(process.cwd(), "Logs");

function removeLogs() {
  if (!fs.existsSync(logsDir)) {
    console.log("No Logs directory found. Nothing to remove.");
    return;
  }
  const files = fs.readdirSync(logsDir);
  for (const file of files) {
    const filePath = path.join(logsDir, file);
    if (fs.lstatSync(filePath).isFile()) {
      fs.unlinkSync(filePath);
      console.log("deleted:", file);
    }
  }
  fs.rmdirSync(logsDir);
  console.log("removed directory:", logsDir);
}

removeLogs();
