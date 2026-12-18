// Case-study links opt in with data-image-viewer and point to the original image.
const evidenceLinks = document.querySelectorAll('a[data-image-viewer]');

if (evidenceLinks.length && typeof HTMLDialogElement !== 'undefined' &&
    typeof HTMLDialogElement.prototype.showModal === 'function') {
  const dialog = document.createElement('dialog');
  dialog.className = 'image-lightbox';
  dialog.setAttribute('aria-labelledby', 'image-lightbox-title');
  dialog.innerHTML = `
    <div class="image-lightbox-header">
      <h2 id="image-lightbox-title">Project image</h2>
      <button type="button" data-close autofocus>Close</button>
    </div>
    <div class="image-lightbox-controls" role="group" aria-label="Image zoom">
      <button type="button" data-zoom-out>Zoom out</button>
      <button type="button" data-zoom-in>Zoom in</button>
      <button type="button" data-fit>Fit to screen</button>
      <output class="image-lightbox-scale" aria-label="Image scale"></output>
    </div>
    <div class="image-lightbox-viewport" role="region" aria-label="Image viewing area" tabindex="0">
      <div class="image-lightbox-stage">
        <img alt="" draggable="false" hidden>
        <p class="image-lightbox-message" role="status" hidden></p>
      </div>
    </div>
    <p class="image-lightbox-caption"></p>
  `;
  document.body.append(dialog);

  const closeButton = dialog.querySelector('[data-close]');
  const zoomOutButton = dialog.querySelector('[data-zoom-out]');
  const zoomInButton = dialog.querySelector('[data-zoom-in]');
  const fitButton = dialog.querySelector('[data-fit]');
  const viewport = dialog.querySelector('.image-lightbox-viewport');
  const image = dialog.querySelector('img');
  let chart;
  const caption = dialog.querySelector('.image-lightbox-caption');
  const scale = dialog.querySelector('.image-lightbox-scale');
  const message = dialog.querySelector('.image-lightbox-message');
  const focusOrder = [closeButton, zoomOutButton, zoomInButton, fitButton, viewport];
  const zoomLevels = [1, 1.5, 2, 3, 4, 5];
  let opener;
  let pagePosition;
  let zoomIndex = 0;
  let drag;

  function updateControls() {
    const isLoading = !chart && image.hidden;
    zoomOutButton.setAttribute('aria-disabled', String(isLoading || zoomIndex === 0));
    zoomInButton.setAttribute('aria-disabled', String(isLoading || zoomIndex === zoomLevels.length - 1));
    fitButton.setAttribute('aria-disabled', String(isLoading || zoomIndex === 0));
  }

  function centerOf(axisOffset, visibleSize, scrollSize) {
    return scrollSize > visibleSize ? (axisOffset + visibleSize / 2) / scrollSize : 0.5;
  }

  function sizeImage() {
    const visual = chart || image;
    const width = chart ? chart.viewBox.baseVal.width : image.naturalWidth;
    const height = chart ? chart.viewBox.baseVal.height : image.naturalHeight;
    if (!dialog.open || (!chart && image.hidden) || !width || !height) return;
    const centerX = centerOf(viewport.scrollLeft, viewport.clientWidth, viewport.scrollWidth);
    const centerY = centerOf(viewport.scrollTop, viewport.clientHeight, viewport.scrollHeight);
    const fit = Math.min(viewport.offsetWidth / width,
      viewport.offsetHeight / height, 1);
    const imageScale = fit * zoomLevels[zoomIndex];
    visual.style.width = `${width * imageScale}px`;
    viewport.toggleAttribute('data-enlarged', zoomIndex > 0);
    viewport.scrollTo({
      left: centerX * viewport.scrollWidth - viewport.clientWidth / 2,
      top: centerY * viewport.scrollHeight - viewport.clientHeight / 2,
      behavior: 'instant',
    });
    const label = `${Math.round(imageScale * 100)}%`;
    if (scale.value !== label) scale.value = label;
    updateControls();
  }

  function setZoom(nextIndex) {
    if (!chart && image.hidden) return;
    zoomIndex = Math.max(0, Math.min(nextIndex, zoomLevels.length - 1));
    sizeImage();
  }

  dialog.addEventListener('close', () => {
    document.body.classList.remove('image-lightbox-open');
    document.body.style.removeProperty('--image-lightbox-page-top');
    opener.focus({ preventScroll: true });
    window.scrollTo({ ...pagePosition, behavior: 'instant' });
    drag = undefined;
    viewport.removeAttribute('data-dragging');
    image.hidden = true;
    image.removeAttribute('src');
    chart?.remove();
    chart = undefined;
  });

  dialog.addEventListener('keydown', (event) => {
    if (event.key !== 'Tab') return;
    const first = focusOrder[0];
    const last = focusOrder[focusOrder.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  evidenceLinks.forEach((link) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
          event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = link;
      pagePosition = { left: window.scrollX, top: window.scrollY };
      zoomIndex = 0;
      scale.value = '';
      image.alt = link.querySelector('img')?.alt ?? '';
      caption.textContent = link.closest('figure')?.querySelector('figcaption')?.textContent.trim() ?? '';
      message.textContent = 'Loading image…';
      message.hidden = false;
      viewport.removeAttribute('data-enlarged');
      updateControls();

      document.body.style.setProperty('--image-lightbox-page-top', `${-pagePosition.top}px`);
      document.body.classList.add('image-lightbox-open');
      dialog.showModal();
      const sourceChart = link.querySelector('svg.visual-chart');
      if (sourceChart) {
        chart = sourceChart.cloneNode(true);
        chart.removeAttribute('style');
        message.hidden = true;
        image.before(chart);
        sizeImage();
      } else {
        image.src = link.href;
      }
    });
  });

  image.addEventListener('load', () => {
    if (!dialog.open) return;
    message.hidden = true;
    image.hidden = false;
    sizeImage();
  });
  image.addEventListener('error', () => {
    if (!dialog.open) return;
    message.textContent = 'The image could not be loaded.';
  });

  closeButton.addEventListener('click', () => dialog.close());
  zoomOutButton.addEventListener('click', () => setZoom(zoomIndex - 1));
  zoomInButton.addEventListener('click', () => setZoom(zoomIndex + 1));
  fitButton.addEventListener('click', () => setZoom(0));
  new ResizeObserver(sizeImage).observe(viewport);

  // Touch and trackpad users can pan with native scrolling. Add mouse dragging.
  viewport.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 ||
        !event.target.closest("img, svg.visual-chart") || !viewport.hasAttribute('data-enlarged')) return;

    drag = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      left: viewport.scrollLeft, top: viewport.scrollTop,
    };
    viewport.setPointerCapture(drag.id);
    viewport.setAttribute('data-dragging', '');
  });

  viewport.addEventListener('pointermove', (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    viewport.scrollLeft = drag.left + drag.x - event.clientX;
    viewport.scrollTop = drag.top + drag.y - event.clientY;
  });

  viewport.addEventListener('lostpointercapture', () => {
    drag = undefined;
    viewport.removeAttribute('data-dragging');
  });
}

const projectGrid = document.querySelector('.project-grid');

if (projectGrid) {
  const pointerMedia = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const marker = document.createElement('span');
  marker.className = 'project-pointer';
  marker.setAttribute('aria-hidden', 'true');
  marker.hidden = true;
  document.body.append(marker);
  let activeCover;

  projectGrid.querySelectorAll('.project-card').forEach(card => {
    const note = document.createElement('span');
    note.className = 'project-cover-note';
    note.setAttribute('aria-hidden', 'true');
    const summary = document.createElement('span');
    summary.textContent = card.querySelector('.project-summary').textContent;
    const arrow = card.querySelector('h3 .icon').cloneNode(true);
    arrow.setAttribute('class', 'project-cover-arrow');
    note.append(summary, arrow);
    card.querySelector('.project-cover').append(note);
  });

  function hideMarker() {
    activeCover?.removeAttribute('data-cover-hover');
    activeCover = undefined;
    marker.hidden = true;
  }

  projectGrid.addEventListener('pointermove', event => {
    if (!pointerMedia.matches || event.pointerType !== 'mouse' || event.buttons) {
      hideMarker();
      return;
    }
    const cover = event.target.closest('.project-card')?.querySelector('.project-cover');
    const bounds = cover?.getBoundingClientRect();
    if (!bounds || event.clientX < bounds.left || event.clientX >= bounds.right ||
        event.clientY < bounds.top || event.clientY >= bounds.bottom) {
      hideMarker();
      return;
    }
    if (activeCover !== cover) {
      hideMarker();
      activeCover = cover;
      cover.dataset.coverHover = '';
    }
    marker.style.setProperty('--pointer-x', `${event.clientX + 15}px`);
    marker.style.setProperty('--pointer-y', `${event.clientY + 14}px`);
    marker.hidden = false;
  });
  projectGrid.addEventListener('pointerleave', hideMarker);
  projectGrid.addEventListener('pointerdown', hideMarker);
  window.addEventListener('scroll', hideMarker, { passive: true });
  window.addEventListener('blur', hideMarker);
  pointerMedia.addEventListener('change', hideMarker);
}

const viewControls = document.querySelector('.project-views');

if (viewControls && projectGrid) {
  const views = [...viewControls.querySelectorAll('button')];
  const projects = viewControls.closest('.portfolio-projects');
  const storageKey = 'siyu-project-view';

  function setView(view) {
    projects.dataset.view = view;
    views.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
  }

  try {
    if (sessionStorage.getItem(storageKey) === 'list') setView('list');
  } catch {
    // Grid is the default when storage is unavailable.
  }

  viewControls.addEventListener('click', event => {
    const view = event.target.closest('button')?.dataset.view;
    if (!view || projects.dataset.view === view) return;
    setView(view);
    try {
      sessionStorage.setItem(storageKey, view);
    } catch {
      // The control still works for the current page.
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && projectGrid.animate) {
      projectGrid.animate([{ opacity: 0.72 }, { opacity: 1 }], { duration: 195, easing: 'ease-out' });
    }
  });

  viewControls.hidden = false;
}
