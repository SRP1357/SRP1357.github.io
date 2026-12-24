// "Jun 2026 - Present · 7 mos" counts up by itself, the same way LinkedIn counts.
// The page works completely without this file.
{
  for (const el of document.querySelectorAll('[data-since]')) {
    const [year, month] = el.dataset.since.split('-').map(Number);
    const today = new Date();
    const total = (today.getFullYear() - year) * 12 + today.getMonth() + 1 - month + 1;
    const years = Math.floor(total / 12), months = total % 12;
    if (total < 1) continue;
    el.textContent = [
      years && `${years} ${years === 1 ? 'yr' : 'yrs'}`,
      months && `${months} ${months === 1 ? 'mo' : 'mos'}`,
    ].filter(Boolean).join(' ');
  }
}
