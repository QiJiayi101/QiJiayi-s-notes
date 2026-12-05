// Keep heading links clickable; only the adjacent button folds their children.
(() => {
  function setupToc() {
    document.querySelectorAll('[data-md-component="toc"] .md-nav__item').forEach((item) => {
      if (item.querySelector(':scope > .toc-toggle')) return;
      const children = item.querySelector(':scope > nav');
      const link = item.querySelector(':scope > a');
      if (!children || !link) return;

      const title = link.textContent.trim();
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'toc-toggle';
      button.textContent = '›';
      item.classList.add('toc-foldable');
      // Preserve the path to the current heading when opening a deep link.
      const active = Array.from(children.querySelectorAll('a')).some((anchor) =>
        location.hash && anchor.hash === location.hash);
      function setExpanded(expanded) {
        children.hidden = !expanded;
        button.setAttribute('aria-expanded', String(expanded));
        button.setAttribute('aria-label', `${expanded ? '折叠' : '展开'} ${title}`);
      }
      setExpanded(active);
      button.addEventListener('click', () => setExpanded(children.hidden));
      item.insertBefore(button, link);
    });
  }

  function revealHash() {
    document.querySelectorAll('[data-md-component="toc"] a').forEach((link) => {
      if (!location.hash || link.hash !== location.hash) return;
      let parent = link.parentElement;
      while (parent) {
        if (parent.matches('.toc-foldable')) {
          const toggle = parent.querySelector(':scope > .toc-toggle');
          if (toggle && toggle.getAttribute('aria-expanded') === 'false') toggle.click();
        }
        parent = parent.parentElement;
      }
    });
  }
  if (typeof document$ !== 'undefined') {
    document$.subscribe(() => { setupToc(); revealHash(); });
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => { setupToc(); revealHash(); });
  } else {
    setupToc(); revealHash();
  }
  window.addEventListener('hashchange', revealHash);
})();
