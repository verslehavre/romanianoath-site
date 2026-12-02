if (navigator.clipboard?.writeText) {
  for (const copyButton of document.querySelectorAll('.oath-copy[data-copy-target]')) {
    const copyText = document.getElementById(copyButton.dataset.copyTarget);
    if (!copyText) continue;

    const label = copyButton.querySelector('span');
    const defaultLabel = label.textContent;
    let resetLabel;
    copyButton.hidden = false;
    copyButton.addEventListener('click', async () => {
      clearTimeout(resetLabel);
      const lines = Array.from(copyText.childNodes, node => node.nodeName === 'BR' ? '\n' : node.textContent)
        .join('').split('\n').map(line => line.trim());
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        label.textContent = 'Скопировано';
      } catch {
        label.textContent = 'Не удалось скопировать';
      }
      resetLabel = setTimeout(() => { label.textContent = defaultLabel; }, 2000);
    });
  }
}
