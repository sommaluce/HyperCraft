document.getElementById('login-form').addEventListener('submit', async function (event) {
    event.preventDefault();
    const nick = document.getElementById('nick').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('confirm').value;
    const message = document.getElementById('message');
    try {
        const account = JSON.parse(localStorage.getItem(accountKey(nick)));
        if (!account || email !== account.email ||
            await passwordVerifier(password, account.salt) !== account.verifier) {
            message.textContent = 'Check your username, email and password, or sign up first.';
            return;
        }
        sessionStorage.setItem('hypercraft.nickname', nick);
        location.href = 'Cart.html';
    } catch {
        message.textContent = 'Open HyperCraft on localhost or HTTPS and allow browser storage.';
    }
});
