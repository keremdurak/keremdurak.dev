const RESET_DELAY_MS = 2000;

const prose = document.querySelector<HTMLElement>('.prose');

if (prose) {
  const { copy = '', copied = '', copyFailed = '' } = prose.dataset;

  for (const pre of prose.querySelectorAll('pre')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'code-block';
    pre.replaceWith(wrapper);

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = copy;
    // Announces "Copied" to screen readers when the label changes.
    button.ariaLive = 'polite';

    let timer: number | undefined;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent ?? '');
        button.textContent = copied;
      } catch {
        button.textContent = copyFailed;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(() => (button.textContent = copy), RESET_DELAY_MS);
    });

    wrapper.append(button, pre);
  }
}
