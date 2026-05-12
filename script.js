/* Katie's Flight Path — interactions
   - Checklist persistence in localStorage
   - Animated progress ring
   - Smooth nav on scroll
*/
(() => {
  'use strict';

  const STORAGE_KEY = 'katie-flight-path::checklist::v1';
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

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      boxes.forEach(box => { if (saved[box.id]) box.checked = true; });
    } catch (e) {
      /* ignore */
    }
  }

  function save() {
    try {
      const state = {};
      boxes.forEach(box => { state[box.id] = box.checked; });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* ignore */
    }
  }

  function update() {
    const done = boxes.filter(b => b.checked).length;
    const total = boxes.length;
    const pct = done / total;
    ringDone.textContent = done;
    ringProgress.style.strokeDashoffset = String(CIRC * (1 - pct));
    progressNote.textContent = messages[Math.min(done, messages.length - 1)];
  }

  boxes.forEach(box => {
    box.addEventListener('change', () => { save(); update(); });
  });

  resetBtn.addEventListener('click', () => {
    boxes.forEach(b => { b.checked = false; });
    save();
    update();
  });

  load();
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
