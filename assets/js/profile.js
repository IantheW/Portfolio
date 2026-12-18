const profile = document.querySelector('.profile-hero');

if (profile) {
  const stage = profile.querySelector('.profile-stage');
  const action = profile.querySelector('.profile-action');
  const face = action.querySelector('.profile-button-face');
  const skip = profile.querySelector('.profile-skip');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 45.999rem)');
  const magneticPointer = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const sessionKey = 'siyu-profile-entrance-v2';
  const paper = stage.querySelector('.profile-paper');
  const parts = [paper, ...stage.querySelectorAll('[data-expands]')];
  let entrance = [];

  function cancelEntrance() {
    const wasOnSkip = document.activeElement === skip;
    entrance.forEach(animation => animation.cancel());
    entrance = [];
    skip.hidden = true;
    profile.classList.remove('is-playing');
    if (wasOnSkip) action.focus({ preventScroll: true });
  }

  function playEntrance() {
    if (reducedMotion.matches || typeof stage.animate !== 'function') return;
    cancelEntrance();
    const full = stage.getBoundingClientRect();
    const final = parts.map(part => part.getBoundingClientRect());
    stage.classList.add('is-measuring-compact');
    const compact = stage.getBoundingClientRect();
    const initial = parts.map(part => part.getBoundingClientRect());
    stage.classList.remove('is-measuring-compact');
    const narrow = mobile.matches;
    const inset = Math.max(0, (full.height - compact.height) * (narrow ? 0.07 : 0.36));
    const timing = { duration: narrow ? 580 : 790 };
    const settle = 'cubic-bezier(.22,.72,.24,1)';
    entrance = parts.map((part, index) => {
      const from = initial[index];
      const to = final[index];
      const x = from.x - to.x;
      const y = from.y - to.y + inset;
      const scale = `scale(${from.width / to.width}, ${from.height / to.height})`;
      const start = { transform: `translate(${x}px,${y}px) ${scale}`, transformOrigin: 'top left' };
      if (part === paper) {
        return part.animate([
          { ...start, opacity: 1 },
          { ...start, opacity: 1, offset: 0.13, easing: settle },
          { transform: `translate(${x * 0.46}px,${y * 0.46}px) scale(.78,.79)`,
            transformOrigin: 'top left', opacity: 0, offset: 0.64 },
          { opacity: 0 },
        ], timing);
      }
      const keyframes = [start, { ...start, offset: 0.13, easing: settle }];
      if (narrow && part.classList.contains('profile-visual')) {
        keyframes.push({
          transform: `translate(${x}px,0) ${scale}`,
          transformOrigin: 'top left', offset: 0.46, easing: settle,
        });
      }
      return part.animate([...keyframes, { transform: 'none', transformOrigin: 'top left' }], timing);
    });
    stage.querySelectorAll('[data-profile-reveal]').forEach(part => {
      entrance.push(part.animate([
        { opacity: 0, transform: 'translateY(0.35rem)', offset: 0 },
        { opacity: 0, transform: 'translateY(0.35rem)', offset: 0.72, easing: 'ease-out' },
        { opacity: 1, transform: 'none' },
      ], timing));
    });
    skip.hidden = false;
    profile.classList.add('is-playing');
    const thisEntrance = entrance;
    entrance[0].finished.then(() => {
      if (entrance === thisEntrance) cancelEntrance();
    }).catch(() => {});
  }

  function firstVisit() {
    try {
      if (sessionStorage.getItem(sessionKey)) return false;
      sessionStorage.setItem(sessionKey, 'shown');
      return true;
    } catch {
      return false;
    }
  }

  skip.addEventListener('click', () => {
    cancelEntrance();
    action.focus({ preventScroll: true });
  });

  document.addEventListener('keydown', event => {
    if (entrance.length && event.key === 'Escape') {
      cancelEntrance();
    }
  });

  profile.addEventListener('focusin', event => {
    if (entrance.length && event.target !== skip &&
        event.target.matches(':focus-visible')) cancelEntrance();
  });

  window.addEventListener('scroll', cancelEntrance, { passive: true });
  window.addEventListener('resize', cancelEntrance);
  window.addEventListener('pagehide', cancelEntrance);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) cancelEntrance();
  });

  let frame;
  let x = 0;
  let y = 0;
  let aimX = 0;
  let aimY = 0;

  function moveButton() {
    x += (aimX - x) * 0.23;
    y += (aimY - y) * 0.23;
    const settled = Math.abs(aimX - x) + Math.abs(aimY - y) < 0.08;
    if (settled) {
      x = aimX;
      y = aimY;
    }
    face.style.transform = x || y ? `translate(${x}px,${y}px)` : '';
    frame = settled ? undefined : requestAnimationFrame(moveButton);
  }

  function aimButton(nextX, nextY) {
    aimX = nextX;
    aimY = nextY;
    if (frame === undefined) frame = requestAnimationFrame(moveButton);
  }

  action.addEventListener('pointermove', event => {
    if (!magneticPointer.matches || event.pointerType !== 'mouse' || entrance.length) return;
    const box = action.getBoundingClientRect();
    aimButton((event.clientX - box.x - box.width / 2) * 17 / box.width,
      (event.clientY - box.y - box.height / 2) * 12 / box.height);
  });

  function resetButton() {
    cancelAnimationFrame(frame);
    frame = undefined;
    x = y = aimX = aimY = 0;
    face.style.transform = '';
  }

  function resumeEntrance() {
    entrance.forEach(animation => animation.play());
  }

  action.addEventListener('pointerdown', () => entrance.forEach(animation => animation.pause()));
  action.addEventListener('pointerup', resumeEntrance);
  action.addEventListener('pointercancel', resumeEntrance);
  action.addEventListener('pointerleave', () => {
    if (magneticPointer.matches) aimButton(0, 0);
    resumeEntrance();
  });
  magneticPointer.addEventListener('change', resetButton);

  if (profile.querySelector('.profile-portrait') && !location.hash && !reducedMotion.matches && firstVisit()) {
    playEntrance();
  }
}
