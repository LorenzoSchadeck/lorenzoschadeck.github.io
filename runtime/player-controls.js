window.configureRuntimeFullscreen = function () {
  const container = document.getElementById('unity-container');
  const button = document.getElementById('unity-fullscreen-button');

  function updateLabel() {
    const expanded = document.fullscreenElement === container || container.classList.contains('runtime-expanded');
    button.textContent = expanded ? 'Exit fullscreen' : 'Fullscreen';
    button.setAttribute('aria-pressed', String(expanded));
  }

  button.onclick = async () => {
    if (document.fullscreenElement === container) {
      await document.exitFullscreen();
    } else if (container.classList.contains('runtime-expanded')) {
      container.classList.remove('runtime-expanded');
    } else {
      try {
        await container.requestFullscreen();
      } catch {
        container.classList.add('runtime-expanded');
      }
    }
    updateLabel();
  };

  document.addEventListener('fullscreenchange', updateLabel);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && container.classList.contains('runtime-expanded')) {
      container.classList.remove('runtime-expanded');
      updateLabel();
      button.focus();
    }
  });
  updateLabel();
};
