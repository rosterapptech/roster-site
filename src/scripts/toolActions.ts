// Gemeinsame Browser-Logik der Rechner und Generatoren. Nichts davon sendet
// oder speichert Daten (Art. 9 DSGVO): kein Fetch, kein localStorage, keine
// Analytics-Events.

/** Element mit Text – nie innerHTML, damit Eingaben reiner Text bleiben. */
export function el(tag: string, text = '', cls = ''): HTMLElement {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
}

/** Meldet dem App-Hinweis, dass etwas exportiert wurde (ohne Inhalt). */
export function exported(root: HTMLElement) {
  root.querySelector('.tl-result')?.dispatchEvent(new CustomEvent('tool:exported'));
}

/** Datum + n Monate. Gibt es den Tag im Zielmonat nicht (31. → Februar), gilt
 *  dessen letzter Tag. */
export function addMonths(d: Date, n: number): Date {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
}

export const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Verdrahtet Drucken, Kopieren und Neu anfangen. Gibt eine Funktion zurueck,
 *  die Drucken und Kopieren je nach Ergebnis freischaltet. */
export function wireActions(
  root: HTMLElement,
  opts: { asText: () => string; reset: () => void },
): (hasResult: boolean) => void {
  const print = root.querySelector<HTMLButtonElement>('[data-print]')!;
  const copy = root.querySelector<HTMLButtonElement>('[data-copy]')!;
  const label = copy.textContent ?? '';

  print.addEventListener('click', () => {
    window.print();
    exported(root);
  });

  copy.addEventListener('click', async () => {
    const text = opts.asText();
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = copy.dataset.copied ?? label;
      setTimeout(() => (copy.textContent = label), 1800);
    } catch {
      // Zwischenablage gesperrt – Text zum Markieren anzeigen.
      window.prompt(label, text);
    }
    exported(root);
  });

  root.querySelector('[data-reset]')?.addEventListener('click', opts.reset);

  return (hasResult) => {
    print.disabled = copy.disabled = !hasResult;
  };
}
