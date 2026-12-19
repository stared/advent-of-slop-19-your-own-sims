import { labels, type Life } from './life';
export function inspect(onOrder: (id: string) => void) {
  const box = document.createElement('aside');
  box.hidden = true;
  box.innerHTML = `<button aria-label="Close" id="dismiss">×</button><strong></strong><div id="activity"></div>${labels.map((key) => `<label>${key}<meter min="0" max="100"></meter><span></span></label>`).join('')}<div id="memory"></div><div class="actions"><button id="talk">Talk</button><button id="nap">Nap</button><button id="auto">Free will</button></div>`;
  document.querySelector('main')!.append(box);
  const close = () => (box.hidden = true);
  box.querySelector<HTMLButtonElement>('#dismiss')!.onclick = close;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
  for (const button of box.querySelectorAll<HTMLButtonElement>('.actions button'))
    button.onclick = () => onOrder(button.id);
  const meters = box.querySelectorAll('meter');
  return {
    close,
    show(right: boolean) {
      box.hidden = false;
      box.classList.toggle('right', right);
    },
    render(a: Life & { name: string }, status: string, alone: boolean) {
      if (box.hidden) return;
      box.querySelector('strong')!.textContent = a.name + ' · ' + a.trait;
      box.querySelector('#activity')!.textContent = status;
      box.querySelector('#memory')!.textContent = a.memory;
      box.querySelector<HTMLButtonElement>('#talk')!.hidden = alone;
      labels.forEach((key, i) => {
        const meter = meters[i]!;
        const value = Math.round(a.needs[key]);
        meter.value = value;
        meter.nextElementSibling!.textContent = String(value);
      });
    },
  };
}
