// Q3 - File Module: Create Log files
// Student: 101421575

const fs = require("fs");
const path = require("path");

const logsDir = path.join(process.cwd(), "Logs");

function ensureLogsDir() {
  if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
    console.log("Created directory:", logsDir);
  } else {
    console.log("Directory already exists:", logsDir);
  }
}

function createFiles() {
  process.chdir(logsDir);
  for (let i = 0; i < 10; i++) {
    const filename = `log${i}.txt`;
    const content = `[${new Date().toISOString()}] This is ${filename}\n`;
    fs.writeFileSync(filename, content, "utf8");
    console.log("created:", filename);
  }
}

ensureLogsDir();
createFiles();
