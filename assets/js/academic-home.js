'use strict';

(() => {
  const header = document.querySelector('.fixed-block');
  const updateHeader = () => { header.hidden = window.scrollY <= 200; };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  document.querySelectorAll('[data-disclosure]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.dataset.disclosure);
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
    });
  });

  const filterButtons = document.querySelectorAll('[data-publication-filter]');
  function filterPublications(mode) {
    const entries = document.querySelectorAll('[data-publication="publication"]');
    const hasSelected = Array.from(entries).some(entry => entry.classList.contains('pub-selected'));
    if (!hasSelected) mode = 'all';
    entries.forEach(entry => { entry.hidden = mode !== 'all' && !entry.classList.contains('pub-selected'); });
    document.querySelectorAll('.pub-year').forEach(group => {
      group.hidden = !Array.from(group.querySelectorAll('.paper-entry')).some(entry => !entry.hidden);
    });
    filterButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.publicationFilter === mode)));
  }
  filterButtons.forEach(button => button.addEventListener('click', () => filterPublications(button.dataset.publicationFilter)));
  filterPublications('selected');

  document.querySelectorAll('.copy-citation').forEach(button => {
    button.addEventListener('click', async () => {
      const status = button.parentElement.querySelector('.copy-status');
      try {
        await navigator.clipboard.writeText(button.parentElement.querySelector('pre').textContent);
        status.textContent = 'Citation copied.';
      } catch {
        status.textContent = 'Select the citation text to copy it.';
      }
    });
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function loadVideo(video) {
    const source = video.querySelector('source[data-src]');
    if (!source) return;
    source.src = source.dataset.src;
    source.removeAttribute('data-src');
    if (reduceMotion) video.autoplay = false;
    video.load();
    if (!reduceMotion) video.play().catch(() => {});
  }
  const videos = document.querySelectorAll('.media-preview video');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        loadVideo(entry.target);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '300px 0px' });
    videos.forEach(video => observer.observe(video));
  } else {
    videos.forEach(loadVideo);
  }

  const dialog = document.querySelector('.media-lightbox');
  const content = dialog.querySelector('.lightbox-content');
  document.querySelectorAll('.media-preview').forEach(button => {
    button.addEventListener('click', () => {
      const isVideo = button.dataset.mediaType === 'video';
      const media = document.createElement(isVideo ? 'video' : 'img');
      media.src = button.dataset.media;
      if (isVideo) {
        media.controls = true;
        media.autoplay = !reduceMotion;
        media.loop = true;
        media.muted = true;
        media.playsInline = true;
      } else {
        media.alt = button.querySelector('img').alt;
      }
      content.replaceChildren(media);
      dialog.showModal();
      document.body.style.overflow = 'hidden';
    });
  });
  dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === content) dialog.close();
  });
  dialog.addEventListener('close', () => {
    const video = content.querySelector('video');
    if (video) video.pause();
    content.replaceChildren();
    document.body.style.overflow = '';
  });
})();
