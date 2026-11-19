(() => {
  'use strict';
  const config = window.PROPOSAL || {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const page = document.body.dataset.page;
  document.querySelectorAll('[data-name]').forEach(el => el.textContent = config.name || 'LAAD');
  document.querySelector(`[data-chapter="${page}"]`)?.setAttribute('aria-current', 'page');
  document.querySelectorAll('.next-page').forEach(link => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || reducedMotion) return;
    event.preventDefault();
    document.body.classList.add('turning');
    window.setTimeout(() => { location.href = link.href; }, 430);
  }));
  window.addEventListener('pageshow', () => document.body.classList.remove('turning'));
  if (page === 'welcome') {
    const comments = config.comments || [];
    let current = 0;
    if (comments.length) document.getElementById('welcome-comment').textContent = comments[0];
    document.getElementById('another-note').addEventListener('click', () => {
      if (comments.length < 2) return;
      let next;
      do { next = Math.floor(Math.random() * comments.length); } while (next === current);
      current = next;
      document.getElementById('welcome-comment').textContent = comments[current];
    });
  }
  if (page === 'memories') {
    // Shuffle a copy on each page load; preserve each photo's metadata.
    const photos = [...(window.MEMORY_PHOTOS || [])];
    for (let i = photos.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [photos[i], photos[j]] = [photos[j], photos[i]];
    }
    const gallery = document.getElementById('memory-gallery');
    const dialog = document.getElementById('photo-dialog');
    const large = document.getElementById('large-photo');
    const zoom = document.getElementById('photo-zoom');
    const video = document.getElementById('memory-video');
    const zoomLabel = document.querySelector('label[for="photo-zoom"]');
    let activePhoto = null;
    let manuallyPaused = reducedMotion;
    const pause = document.getElementById('pause-gallery');
    function setPause() {
      gallery.classList.toggle('paused', manuallyPaused || dialog.open);
      pause.setAttribute('aria-pressed', String(manuallyPaused));
      pause.textContent = manuallyPaused ? 'Resume the floating photos' : 'Pause the floating photos';
      if (reducedMotion) { pause.textContent = 'Motion reduced for your device'; pause.disabled = true; }
    }
    function resetZoom() { zoom.value = '1'; large.style.width = '100%'; large.style.height = '100%'; document.querySelector('.zoom-stage').scrollTo(0, 0); }
    photos.forEach((photo, index) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'memory-photo';
      card.setAttribute('aria-label', `${photo.type === "video" ? "Play video" : "Open photo"}: ${photo.caption}`);
      card.setAttribute('aria-haspopup', 'dialog');
      card.setAttribute('aria-pressed', 'false');
      card.style.setProperty('--angle', `${[-4,3,-2,4,-3][index % 5]}deg`);
      card.style.setProperty('--duration', `${9 + index % 7}s`);
      card.style.setProperty('--delay', `${-index * 1.3}s`);
      const img = document.createElement('img');
      const isVideo = photo.type === 'video';
      img.src = isVideo ? photo.poster : photo.src;
      if (isVideo) card.classList.add('video-card');
      img.alt = photo.caption;
      img.loading = index < 10 ? 'eager' : 'lazy';
      img.width = 1000; img.height = 750;
      const caption = document.createElement('span');
      caption.className = 'caption'; caption.textContent = photo.caption;
      card.append(img, caption);
      if (isVideo) {
        const badge = document.createElement('span');
        badge.className = 'video-badge'; badge.textContent = '▶ VIDEO';
        badge.setAttribute('aria-hidden', 'true'); card.append(badge);
      }
      card.addEventListener('click', () => {
        activePhoto = card;
        card.classList.add('pinned');
        card.setAttribute('aria-pressed', 'true');
        large.hidden = isVideo; video.hidden = !isVideo;
        zoom.hidden = isVideo; zoomLabel.hidden = isVideo;
        document.querySelector('.zoom-stage').classList.toggle('video-stage', isVideo);
        if (isVideo) {
          video.src = photo.src; video.load();
        } else { large.src = photo.src; large.alt = img.alt; }
        document.getElementById('photo-caption').textContent = photo.caption;
        const credit = document.getElementById('photo-credit');
        credit.hidden = !photo.source;
        if (photo.source) { credit.href = photo.source; credit.textContent = photo.author ? `Photo by ${photo.author} ↗` : 'Photo source ↗'; }
        else { credit.removeAttribute('href'); credit.textContent = ''; }
        resetZoom();
        dialog.showModal();
        document.body.style.overflow = 'hidden';
        setPause();
        document.getElementById('close-photo').focus();
      });
      gallery.append(card);
    });
    document.querySelector('.sample-label').textContent = `${photos.length} MEMORIES · A LITTLE US`;
    if (!photos.length) gallery.textContent = 'The photographs are not available yet.';
    pause.addEventListener('click', () => { manuallyPaused = !manuallyPaused; setPause(); });
    document.getElementById('close-photo').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) { const box = dialog.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close(); } });
    dialog.addEventListener('close', () => { video.pause(); video.removeAttribute('src'); video.load(); document.body.style.overflow = ''; setPause(); activePhoto?.focus({ preventScroll: true }); });
    document.getElementById('unpin-photo').addEventListener('click', () => { activePhoto?.classList.remove('pinned'); activePhoto?.setAttribute('aria-pressed', 'false'); dialog.close(); });
    zoom.addEventListener('input', () => { const percentage = Number(zoom.value) * 100; large.style.width = `${percentage}%`; large.style.height = `${percentage}%`; });
    window.addEventListener('pagehide', () => video.pause());
    setPause();
  }
  if (page === 'choice') {
    if (config.message) document.getElementById('personal-message').textContent = config.message;
    if (config.question && config.question !== 'Will you be my girlfriend?') document.getElementById('proposal-question').textContent = config.question;
    const no = document.getElementById('no-answer');
    const area = document.getElementById('answer-area');
    const yes = document.getElementById('yes-answer');
    let hops = 0;
    function dodge() {
      if (reducedMotion) return;
      hops++;
      const bounds = area.getBoundingClientRect();
      const yesBox = yes.getBoundingClientRect();
      const width = no.offsetWidth;
      const height = no.offsetHeight;
      const candidates = [
        {left: 0, top: 0},
        {left: Math.max(0, bounds.width - width), top: 0},
        {left: Math.max(0, bounds.width - width), top: bounds.height - height},
        {left: 0, top: bounds.height - height}
      ];
      let point = candidates[hops % candidates.length];
      no.style.position = 'absolute'; no.style.left = `${point.left}px`; no.style.top = `${point.top}px`;
      document.getElementById('playful-status').textContent = ['Oops. It got shy.','404: button briefly unavailable.','Okay, use “No, seriously” if you mean it.'][Math.min(hops - 1, 2)];
    }
    no.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') dodge(); });
    no.addEventListener('click', event => { if (event.detail === 0 || reducedMotion) respond(false); else dodge(); });
    function respond(accepted) {
      document.getElementById('question-content').hidden = true;
      const response = document.getElementById('response'); response.hidden = false;
      document.getElementById('response-kicker').textContent = accepted ? '200 OK / A NEW CHAPTER' : 'THANK YOU FOR BEING HONEST';
      document.querySelector('.response-symbol').textContent = accepted ? '♡' : '✧';
      document.getElementById('response-title').textContent = accepted ? 'Well, hello, us.' : 'No pressure. Always.';
      document.getElementById('response-message').textContent = accepted ? 'You just made this little website worth it. Here’s to more laughs, more moments, and finding out what comes next together.' : 'Your answer matters. Thank you for taking a little walk through this with me.';
      response.focus({preventScroll:true});
      if (accepted && !reducedMotion) celebrate();
    }
    yes.addEventListener('click', () => respond(true));
    const seriousNo = document.getElementById('serious-no');
    const noErrors = document.getElementById('no-errors');
    const noMessages = ['This option breaks my heart', 'Opps maybe it was a mistake', 'Goodbye my Lover'];
    let noStep = 0;
    seriousNo.addEventListener('click', () => {
      if (noStep >= noMessages.length) { respond(false); return; }
      const label = document.createElement('span');
      label.className = 'no-error-label';
      label.textContent = `HEART.LOG / ERROR 0${noStep + 1}`;
      const message = document.createElement('p');
      message.textContent = noMessages[noStep++];
      const hint = document.createElement('small');
      hint.textContent = noStep === noMessages.length ? 'Click “Confirm No” to make your choice.' : 'Click “No, seriously” to continue.';
      noErrors.replaceChildren(label, message, hint);
      noErrors.classList.add('visible');
      seriousNo.textContent = noStep === noMessages.length ? 'Confirm No' : 'No, seriously';
    });
    document.getElementById('reset-answer').addEventListener('click', () => {
      document.getElementById('response').hidden = true;
      document.getElementById('question-content').hidden = false;
      document.getElementById('confetti').replaceChildren();
      no.style.position = ''; no.style.left = ''; no.style.top = ''; hops = 0;
      noStep = 0; noErrors.replaceChildren(); noErrors.classList.remove('visible'); seriousNo.textContent = 'No, seriously';
      document.getElementById('playful-status').textContent = 'Fair warning: the “No” button is a little shy.';
      yes.focus({preventScroll:true});
    });
    function celebrate() {
      const container = document.getElementById('confetti'); container.replaceChildren();
      for (let i = 0; i < 70; i++) {
        const piece = document.createElement('i'); piece.className = 'confetti-piece';
        piece.style.setProperty('--x', `${Math.random() * 100}%`);
        piece.style.setProperty('--c', ['#edc77f','#d1a5e7','#da8fa1','#f5e8cc'][i % 4]);
        piece.style.setProperty('--t', `${3 + Math.random() * 3}s`);
        piece.style.setProperty('--d', `${Math.random()}s`); container.append(piece);
      }
      window.setTimeout(() => container.replaceChildren(), 7500);
    }
    window.addEventListener('resize', () => { no.style.position = ''; no.style.left = ''; no.style.top = ''; });
  }
})();

