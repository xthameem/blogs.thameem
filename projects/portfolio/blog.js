/* global POSTS */
(function () {
  const listEl = document.getElementById('postList');
  const titleEl = document.getElementById('postTitle');
  const contentEl = document.getElementById('postContent');

  function renderIndex(activeSlug) {
    if (!listEl) return;
    listEl.innerHTML = '';
    POSTS.forEach(post => {
      const a = document.createElement('a');
      a.href = `?post=${encodeURIComponent(post.slug)}`;
      a.textContent = post.title;
      if (post.slug === activeSlug) a.setAttribute('aria-current', 'true');
      listEl.appendChild(a);
    });
  }

  function renderPost(slug) {
    const post = POSTS.find(p => p.slug === slug) || POSTS[0];
    if (titleEl) titleEl.textContent = post.title;
    if (contentEl) contentEl.innerHTML = post.html;
    renderIndex(post.slug);
    document.title = `${post.title} – Muhammed Thameem`;
  }

  const params = new URLSearchParams(location.search);
  renderPost(params.get('post'));
})();


