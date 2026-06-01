const fs = require("fs");
const path = require("path");

const logDir = path.join(__dirname, "..", "..", "logs");
const authLogPath = path.join(logDir, "auth.log");

function ensureLogFile() {
  if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
  }

  if (!fs.existsSync(authLogPath)) {
    fs.writeFileSync(authLogPath, "", "utf8");
  }
}

function logFailedLogin({ ip, email, reason }) {
  ensureLogFile();
  const safeEmail = String(email || "unknown").replace(/[\r\n]/g, "");
  const safeIp = String(ip || "unknown").replace(/[\r\n]/g, "");
  const safeReason = String(reason || "unknown").replace(/[\r\n]/g, "");
  const line = `${new Date().toISOString()} FAILED_LOGIN ip=${safeIp} email=${safeEmail} reason=${safeReason}\n`;
  fs.appendFileSync(authLogPath, line, "utf8");
}

module.exports = { ensureLogFile, logFailedLogin, authLogPath };
