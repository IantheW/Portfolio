const interestGallery = document.querySelector('.beyond-gallery');

if (interestGallery) {
  const controls = interestGallery.querySelector('.interest-controls');
  const buttons = [...controls.querySelectorAll('button')];
  const panels = buttons.map(button => document.getElementById(button.getAttribute('aria-controls')));
  const description = controls.querySelector('.interest-description');
  const descriptions = panels.map(panel => panel.querySelector('.interest-panel-copy p'));
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  const help = interestGallery.querySelector('.interest-photo-help');
  const clearHover = panels.map(panel => {
    panel.setAttribute('aria-describedby', help.id);
    return enhancePhotoFan(panel.querySelector('.interest-collage'), mouse);
  });

  // Keep space for the longest description at the current width.
  for (const paragraph of descriptions) {
    paragraph.setAttribute('aria-hidden', 'true');
    description.parentElement.append(paragraph);
  }

  let activeIndex;

  function selectInterest(index) {
    if (index === activeIndex) return;
    clearHover[activeIndex]?.();
    activeIndex = index;
    buttons.forEach((button, position) => {
      button.setAttribute('aria-pressed', String(position === index));
      panels[position].hidden = position !== index;
    });
    description.textContent = descriptions[index].textContent;
  }

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => selectInterest(index));
    button.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || !mouse.matches) return;
      const focused = document.activeElement;
      if (panels[activeIndex]?.contains(focused) && focused.matches(':focus-visible')) return;
      selectInterest(index);
    });
  });

  mouse.addEventListener('change', () => clearHover.forEach(clear => clear()));
  selectInterest(0);
  interestGallery.classList.add('is-interactive');
  controls.hidden = false;
  help.hidden = false;
}

function enhancePhotoFan(fan, mouse) {
  for (const image of fan.querySelectorAll('img')) {
    const slot = document.createElement('div');
    slot.className = 'photo-slot';
    slot.dataset.photo = image.src.match(/photo-(\d+)/)[1];

    const photo = document.createElement('div');
    photo.className = 'gallery-photo';
    photo.setAttribute('aria-hidden', 'true');
    photo.append(image);

    const hit = document.createElement('button');
    hit.type = 'button';
    hit.className = 'photo-hit';
    hit.setAttribute('aria-label', image.alt);
    hit.setAttribute('aria-pressed', 'false');
    slot.append(photo, hit);
    fan.append(slot);
  }

  fan.querySelector('.interest-companions').remove();
  fan.classList.add('is-fan');

  let hovered;
  let selected;
  let foreground;
  let pointerTarget;
  let hoverTimer;

  function updateForeground() {
    const next = hovered || selected;
    if (next === foreground) return;
    foreground?.classList.remove('is-foreground');
    next?.classList.add('is-foreground');
    fan.classList.toggle('has-foreground', Boolean(next));
    foreground = next;
  }

  function selectPhoto(hit) {
    selected?.querySelector('button').setAttribute('aria-pressed', 'false');
    selected = selected === hit?.parentElement ? undefined : hit?.parentElement;
    selected?.querySelector('button').setAttribute('aria-pressed', 'true');
    window.clearTimeout(hoverTimer);
    hovered = undefined;
    updateForeground();
  }

  function leaveFan() {
    window.clearTimeout(hoverTimer);
    hovered = pointerTarget = undefined;
    updateForeground();
  }

  fan.addEventListener('pointermove', event => {
    if (!mouse.matches || event.pointerType !== 'mouse' || event.buttons) return;
    const target = event.target.closest('.photo-hit')?.parentElement;
    if (target === pointerTarget) return;
    window.clearTimeout(hoverTimer);
    pointerTarget = target;
    // Let the pointer settle when it passes briefly through a neighboring zone.
    hoverTimer = window.setTimeout(() => {
      hovered = target;
      updateForeground();
    }, 60);
  });

  fan.addEventListener('pointerleave', leaveFan);

  fan.addEventListener('click', event => {
    const hit = event.target.closest('.photo-hit');
    if (hit) selectPhoto(hit);
  });

  fan.addEventListener('keydown', event => {
    if (event.key === 'Escape') selectPhoto();
  });

  return leaveFan;
}
