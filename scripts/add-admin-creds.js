const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '..', '.env');
const newKeys = {
    'ADMIN_EMAIL': 'admin@recvcpc.com',
    'ADMIN_PASSWORD': '@Abc123456'
};

let envContent = '';
if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8');
}

const lines = envContent.split('\n');
const newLines = [];
const keysFound = {};

lines.forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
        const key = match[1].trim();
        if (newKeys[key]) {
            // Don't overwrite if it exists, user generally manually manages this, but here I am enforcing it based on plan
            newLines.push(`${key}=${newKeys[key]}`);
            keysFound[key] = true;
        } else {
            newLines.push(line);
        }
    } else {
        newLines.push(line);
    }
});

// Append missing keys
Object.keys(newKeys).forEach(key => {
    if (!keysFound[key]) {
        if (newLines.length > 0 && newLines[newLines.length - 1] !== '') {
            newLines.push('');
        }
        newLines.push(`${key}=${newKeys[key]}`);
    }
});

fs.writeFileSync(envPath, newLines.join('\n'));
console.log('✅ .env updated with ADMIN credentials');
