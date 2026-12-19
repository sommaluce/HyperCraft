const serverAddress = 'play.hypercraft.net';
const copyStatus = document.getElementById('play-copy-alert');
let hideStatus;

document.getElementById('copy-btn').addEventListener('click', async () => {
    clearTimeout(hideStatus);
    try {
        await navigator.clipboard.writeText(serverAddress);
        copyStatus.textContent = 'IP copied!';
    } catch {
        copyStatus.textContent = 'Copy this server address: ' + serverAddress;
    }
    copyStatus.classList.add('show');
    hideStatus = setTimeout(() => copyStatus.classList.remove('show'), 5000);
});
