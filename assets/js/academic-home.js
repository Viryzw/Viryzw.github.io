'use strict';

(() => {
  const projectPreviewPauses = new Map();
  const header = document.querySelector('.fixed-block');
  const updateHeader = () => { header.hidden = window.scrollY <= 200; };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  document.querySelectorAll('[data-disclosure]').forEach(button => {
    button.addEventListener('click', () => {
      const panel = document.getElementById(button.dataset.disclosure);
      panel.hidden = !panel.hidden;
      button.setAttribute('aria-expanded', String(!panel.hidden));
      if (panel.hidden) {
        panel.querySelectorAll('[data-project-video]').forEach(video => projectPreviewPauses.get(video)?.());
      }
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
  const projectObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) projectPreviewPauses.get(entry.target)?.();
    });
  }) : null;
  document.querySelectorAll('[data-project-video]').forEach(video => {
    const preview = video.closest('.project-preview');
    let wantsPlayback = false;
    let frameCallbackPending = false;
    function pause() {
      wantsPlayback = false;
      video.pause();
    }
    function play() {
      wantsPlayback = true;
      video.play().then(() => {
        if (!wantsPlayback) video.pause();
      }).catch(() => {
        if (video.error) preview.classList.remove('has-project-frame');
      });
    }
    function revealFrame() {
      if (preview.classList.contains('has-project-frame')) return;
      if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) return;
      if ('requestVideoFrameCallback' in video) {
        if (frameCallbackPending) return;
        frameCallbackPending = true;
        video.requestVideoFrameCallback(() => {
          frameCallbackPending = false;
          if (!video.error && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
            preview.classList.add('has-project-frame');
          }
        });
      } else if (video.currentTime > 0) {
        preview.classList.add('has-project-frame');
      }
    }
    video.addEventListener('loadeddata', revealFrame);
    video.addEventListener('seeked', revealFrame);
    video.addEventListener('timeupdate', revealFrame);
    revealFrame();
    video.addEventListener('playing', () => {
      revealFrame();
      if (!wantsPlayback) video.pause();
    });
    preview.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'touch' && !reduceMotion) play();
    });
    preview.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'touch') pause();
    });
    video.addEventListener('focus', () => {
      if (video.matches(':focus-visible')) play();
    });
    video.addEventListener('blur', pause);
    video.addEventListener('pointerup', event => {
      if (event.pointerType !== 'touch') return;
      event.preventDefault();
      wantsPlayback ? pause() : play();
    });
    video.addEventListener('keydown', event => {
      if (event.key !== ' ' && event.key !== 'Enter') return;
      event.preventDefault();
      wantsPlayback ? pause() : play();
    });
    video.addEventListener('error', () => {
      pause();
      preview.classList.remove('has-project-frame');
    });
    projectPreviewPauses.set(video, pause);
    projectObserver?.observe(video);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) projectPreviewPauses.forEach(pause => pause());
  });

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
