(() => {
  // A third-party iframe is only requested after an explicit user action.
  document.querySelectorAll('[data-nn-embed]').forEach(button => {
    button.addEventListener('click', () => {
      let url;
      try { url = new URL(button.dataset.nnEmbed); } catch { return; }
      if (url.protocol !== 'https:' || !url.hostname.endsWith('.substack.com') || url.pathname !== '/embed') return;
      const frame = document.createElement('iframe');
      frame.title = 'Iscrizione alla newsletter tramite Substack';
      frame.src = url.href;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      button.replaceWith(frame);
      frame.focus();
    }, {once:true});
  });
  const banner = document.querySelector('[data-nn-banner]');
  if (!banner || /^\/(newsletter|privacy)\/?$/.test(location.pathname)) return;
  let dismissed = false, engaged = false;
  try { dismissed = sessionStorage.getItem('nn-banner-dismissed') === '1'; } catch {}
  if (dismissed) return;
  const hide = () => {
    dismissed = true; banner.hidden = true;
    document.body.classList.remove('nn-banner-visible');
    try { sessionStorage.setItem('nn-banner-dismissed','1'); } catch {}
    window.removeEventListener('scroll', maybeShow);
  };
  const maybeShow = () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    if (!dismissed && engaged && total > 350 && window.scrollY / total > .45 && !document.body.classList.contains('site-menu-open')) {
      banner.hidden = false; document.body.classList.add('nn-banner-visible');
      window.removeEventListener('scroll', maybeShow);
    }
  };
  banner.querySelector('button').addEventListener('click', hide);
  banner.querySelector('a').addEventListener('click', hide);
  window.addEventListener('scroll', maybeShow, {passive:true});
  setTimeout(() => { engaged = true; maybeShow(); }, 18000);
})();