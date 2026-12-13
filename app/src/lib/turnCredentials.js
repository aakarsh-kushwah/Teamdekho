'use strict';
const crypto = require('crypto');
let warned = false;
function generateTurnCredentials() {
    const secret = process.env.TURN_SECRET;
    const host = process.env.TURN_HOST;
    if (!secret || !host) {
        if (!warned) { console.warn('[TURN] missing TURN_SECRET/TURN_HOST - TURN disabled'); warned = true; }
        return null;
    }
    const username = `${Math.floor(Date.now() / 1000) + 6 * 3600}:teamdekho`;
    const credential = crypto.createHmac('sha1', secret).update(username).digest('base64');
    return {
        urls: [`turn:${host}:3478?transport=udp`, `turn:${host}:3478?transport=tcp`],
        username,
        credential,
    };
}
module.exports = { generateTurnCredentials };
