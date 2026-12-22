(() => {
  document.querySelectorAll('[data-prompt-box]').forEach((box) => {
    const button = box.querySelector('.copy-prompt');
    const status = box.querySelector('.copy-status');
    const prompt = box.querySelector('pre code').textContent;
    button.hidden = false;
    button.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(prompt);
        } else {
          const field = document.createElement('textarea');
          field.value = prompt;
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          const copied = document.execCommand('copy');
          field.remove();
          button.focus();
          if (!copied) throw new Error('Copy failed');
        }
        status.textContent = 'Copied';
      } catch {
        status.textContent = 'Could not copy. Select the prompt and copy it manually.';
      }
    });
  });
})();
