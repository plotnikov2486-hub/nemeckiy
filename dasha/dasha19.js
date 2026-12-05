// Оставляем редактируемое предложение и действия на отдельных строках.
document.querySelectorAll('#section5 .hwrow').forEach(function(row, index) {
  const question = row.querySelector('.q');
  const translate = question.querySelector('.hw-tr-btn');
  const prompt = document.createElement('span');
  prompt.className = 'prompt';
  while (question.firstChild && question.firstChild !== translate) prompt.append(question.firstChild);
  question.prepend(prompt);
  prompt.querySelector('input').setAttribute('aria-label', 'Пропуск в предложении ' + (index + 1));
  translate.textContent = 'Перевод';
});
window.addEventListener('load', function() {
  document.querySelectorAll('#section5 .hwrow').forEach(function(row, i) {
    for (const [selector, panelSelector, title] of [
      ['.hw-ответ-кн', '.hw-ответ', 'Ответ'], ['.hw-tr-btn', '.hw-tr', 'Перевод']
    ]) {
      const button = row.querySelector(selector), panel = row.querySelector(panelSelector);
      if (!button || !panel) continue;
      panel.id = 'selfcheck-' + i + '-' + (selector === '.hw-tr-btn' ? 'ru' : 'answer');
      button.textContent = title;
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', String(!panel.hidden));
      button.addEventListener('click', () => button.setAttribute('aria-expanded', String(!panel.hidden)));
    }
  });
});

for (const heading of document.querySelectorAll('.block h2')) {
  const number = heading.querySelector('.num');
  number.textContent = number.textContent.padStart(2, '0');
  const label = heading.lastChild;
  const stamp = label.textContent.match(/ · (\d+:\d+)$/);
  if (stamp) {
    label.textContent = label.textContent.slice(0, stamp.index);
    const time = document.createElement('time');
    time.textContent = stamp[1];
    heading.append(' ', time);
  }
}

// Краткий вид словаря оставляет самопроверку в пределах следующего экрана.
const vocabulary = document.getElementById('cards4_1');
const extraWords = Array.from(vocabulary.children).slice(2);
if (extraWords.length) {
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'more-words';
  toggle.setAttribute('aria-controls', vocabulary.id);
  function showWords(expanded) {
    vocabulary.classList.toggle('compact', !expanded);
    vocabulary.previousElementSibling.hidden = !expanded;
    for (const word of extraWords) word.hidden = !expanded;
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Свернуть список' : 'Все слова (' + vocabulary.children.length + ') и пояснение';
  }
  showWords(false);
  toggle.addEventListener('click', () => showWords(toggle.getAttribute('aria-expanded') === 'false'));
  vocabulary.after(toggle);
}
