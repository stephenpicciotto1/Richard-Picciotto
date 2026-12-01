// Videos play in place on the live site; anywhere else the link opens YouTube.
{
  const live = /(^|\.)richardpicciotto\.com$|github\.io$|^localhost$/.test(location.hostname);
  for (const v of document.querySelectorAll('.vid')) {
    v.addEventListener('click', e => {
      if (!live) return;
      e.preventDefault();
      const t = v.querySelector('.thumb');
      if (t.querySelector('iframe')) return;
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.id}?autoplay=1&start=${v.dataset.t}`;
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.title = v.querySelector('.vt').textContent;
      t.replaceChildren(f);
    });
  }
  for (const i of document.querySelectorAll('.thumb img')) i.addEventListener('error', () => i.remove());
}
