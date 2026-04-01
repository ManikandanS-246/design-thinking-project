const fs   = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

// Initialize db file if not exists
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ donors: [], emergencies: [] }, null, 2));
}

function read() {
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function write(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

module.exports = { read, write };
