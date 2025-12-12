const fs = require('fs');
const path = require('path');
const https = require('https');

const logFile = path.resolve(__dirname, 'stripe-test.log');

function log(message) {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] ${message}\n`;
    console.log(message);
    try {
        fs.appendFileSync(logFile, logLine);
    } catch (e) {
        // Ignore logging errors
    }
}

// Clear previous log
try {
    fs.writeFileSync(logFile, '');
} catch (e) { }

log('🚀 Starting Stripe Check Script...');

// 1. Load Environment Variables manually
const envPath = path.resolve(__dirname, '..', '.env');
log(`Loading .env from: ${envPath}`);

if (!fs.existsSync(envPath)) {
    log('❌ .env file not found!');
    process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {};

envContent.split('\n').forEach(line => {
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
        const key = match[1].trim();
        const value = match[2].trim().replace(/^["'](.*)["']$/, '$1'); // Remove quotes
        envVars[key] = value;
    }
});

const secretKey = envVars['STRIPE_SECRET_KEY'];

if (!secretKey) {
    log('❌ STRIPE_SECRET_KEY not found in .env');
    process.exit(1);
}

log(`✅ Found STRIPE_SECRET_KEY (masked): ${secretKey.substring(0, 8)}...`);

// 2. Simple Test Request
try {
    const Stripe = require('stripe');
    const stripe = new Stripe(secretKey, {
        apiVersion: '2024-12-18.acacia',
    });

    log('🔄 Attempting to connect to Stripe via SDK...');

    stripe.balance.retrieve()
        .then(balance => {
            log('✅ Connection Sucessful!');
            log(`✅ Available Balance: ${balance.available.map(b => `${b.amount / 100} ${b.currency.toUpperCase()}`).join(', ')}`);
            log(`✅ Pending Balance: ${balance.pending.map(b => `${b.amount / 100} ${b.currency.toUpperCase()}`).join(', ')}`);
        })
        .catch(err => {
            log('❌ Stripe Connection Failed:');
            log(err.message);
            if (err.type === 'StripeAuthenticationError') {
                log('👉 Hint: Check if your API Key is correct.');
            }
        });

} catch (err) {
    log(`⚠️ "stripe" module load failed: ${err.message}. Usage "npm install" might be needed?`);
    log('🔄 Falling back to manual HTTPS request...');

    const options = {
        hostname: 'api.stripe.com',
        port: 443,
        path: '/v1/balance',
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${secretKey}`,
        }
    };

    const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => data += chunk);
        res.on('end', () => {
            if (res.statusCode === 200) {
                log('✅ Manual Connection Successful!');
                const balance = JSON.parse(data);
                log('✅ Balance retrieved successfully via HTTP.');
            } else {
                log(`❌ Manual Request Failed with Status: ${res.statusCode}`);
                log(`Response: ${data}`);
            }
        });
    });

    req.on('error', (e) => {
        log(`❌ Request Error: ${e.message}`);
    });
    req.end();
}
