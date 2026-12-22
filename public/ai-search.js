(() => {
  const panel = document.querySelector('.ais-panel');
  const tabs = panel.querySelectorAll('button');
  const samples = [
    [[3,8,5], panel.querySelector('.ais-tip span').textContent],
    [[6,4,7], 'Link the Cork clinic page to the treatment page so patients can find booking details.'],
    [[2,6,4], 'Check the clinic address on the directory pages cited in these answers.']
  ];
  tabs.forEach((tab, index) => tab.addEventListener('click', () => {
    const [scores, action] = samples[index];
    tabs.forEach(button => button.setAttribute('aria-pressed', String(button === tab)));
    panel.querySelectorAll('.ais-bar').forEach((row, i) => {
      row.querySelector('i').style.setProperty('--score', scores[i] * 10 + '%');
      row.querySelector('b').textContent = scores[i] + '/10';
    });
    panel.querySelector('.ais-tip span').textContent = action;
  }));
})();
