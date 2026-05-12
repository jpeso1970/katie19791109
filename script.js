/* Katie's Flight Path — interactions
   - Interactive checklist progress
   - Animated progress ring
   - Smooth nav on scroll
*/
(() => {
  'use strict';
  const checklist = document.getElementById('checklist');
  if (!checklist) return;

  const boxes = Array.from(checklist.querySelectorAll('input[type="checkbox"]'));
  const ringProgress = document.getElementById('ringProgress');
  const ringDone = document.getElementById('ringDone');
  const progressNote = document.getElementById('progressNote');
  const resetBtn = document.getElementById('resetChecklist');

  const RADIUS = 52;
  const CIRC = 2 * Math.PI * RADIUS; // ~326.7
  ringProgress.style.strokeDasharray = String(CIRC);
  ringProgress.style.strokeDashoffset = String(CIRC);

  const messages = [
    'Tap a check when it\u2019s honestly true.',
    'Nice start. Keep going.',
    'You\u2019re shaping the picture.',
    'A third of the way clear.',
    'Real momentum.',
    'More than halfway through pre-flight.',
    'Most boxes are honest yes\u2019s.',
    'Almost cleared for taxi.',
    'One left \u2014 think hard about it.',
    'Cleared for departure. Time to talk to recruiting.'
  ];

  function update() {
    const done = boxes.filter(b => b.checked).length;
    const total = boxes.length;
    const pct = done / total;
    ringDone.textContent = done;
    ringProgress.style.strokeDashoffset = String(CIRC * (1 - pct));
    progressNote.textContent = messages[Math.min(done, messages.length - 1)];
  }

  boxes.forEach(box => {
    box.addEventListener('change', update);
  });

  resetBtn.addEventListener('click', () => {
    boxes.forEach(b => { b.checked = false; });
    update();
  });

  // animate from zero to current on first paint
  requestAnimationFrame(() => requestAnimationFrame(update));

  // Header subtle background change on scroll
  const header = document.getElementById('siteHeader');
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (y > 20 && lastY <= 20) header.style.boxShadow = '0 8px 24px -16px rgba(0,0,0,.6)';
    else if (y <= 20 && lastY > 20) header.style.boxShadow = '';
    lastY = y;
  }, { passive: true });
})();
