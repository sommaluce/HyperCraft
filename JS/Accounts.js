// Browser-local accounts for the coursework demo.
function accountKey(nickname) {
    return 'hypercraft.account.' + nickname.trim().toLowerCase();
}

async function passwordVerifier(password, salt) {
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password),
        'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({
        name: 'PBKDF2', hash: 'SHA-256', salt: Uint8Array.from(salt), iterations: 600000
    }, key, 256);
    return Array.from(new Uint8Array(bits)).join(',');
}
