if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register(new URL('./serviceworker.js', document.currentScript.src))
    .catch(console.error);
}

const installButton = document.createElement('button');
installButton.type = 'button';
installButton.className = 'install-button';
installButton.textContent = 'Install recipes';
installButton.hidden = true;
document.querySelector('.markdown-body h1').after(installButton);

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installButton.hidden = false;
  installButton.onclick = () => {
    installButton.hidden = true;
    installButton.onclick = null;
    event.prompt().catch(console.error);
  };
});

window.addEventListener('appinstalled', () => {
  installButton.hidden = true;
  installButton.onclick = null;
});
