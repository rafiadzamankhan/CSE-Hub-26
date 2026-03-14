  // ===== TOGGLE SECTION =====
  function toggleSection(header) {
    const section = header.parentElement;
    section.classList.toggle('collapsed');
  }

  // ===== FILTER BY CATEGORY =====
  function filterSection(cat, btn) {
    const sections = document.querySelectorAll('.section');
    const btns = document.querySelectorAll('.filter-btn');

    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    sections.forEach(s => {
      if (cat === 'all') {
        s.style.display = '';
      } else {
        s.style.display = (s.dataset.cat === cat) ? '' : 'none';
      }
    });
    // scroll to first visible section
    const first = document.querySelector('.section[style=""]') || document.querySelector('.section');
    if (first) first.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ===== FILTER BY TAG (navbar) =====
  function filterCategory(tag, element) {
    const navTags = document.querySelectorAll('.nav-tag');
    navTags.forEach(t => t.classList.remove('active'));
    element.classList.add('active');

    if (tag === 'all') {
      document.querySelectorAll('.section').forEach(s => s.style.display = '');
      document.querySelectorAll('.link-card').forEach(c => c.style.display = '');
      document.getElementById('noResults').style.display = 'none';
      return;
    }

    // filter individual cards
    document.querySelectorAll('.section').forEach(s => s.style.display = '');
    document.querySelectorAll('.link-card').forEach(card => {
      const tags = card.querySelectorAll('.link-tag');
      const hasTag = Array.from(tags).some(t => t.classList.contains(tag));
      card.style.display = hasTag ? '' : 'none';
    });

    // hide empty sections
    document.querySelectorAll('.section').forEach(s => {
      const visible = s.querySelectorAll('.link-card:not([style="display: none;"])');
      s.style.display = visible.length === 0 ? 'none' : '';
    });
  }

  // ===== SEARCH =====
  const searchInput = document.getElementById('search');
  const noResults = document.getElementById('noResults');
  const searchTerm = document.getElementById('searchTerm');

  searchInput.addEventListener('input', function() {
    const q = this.value.trim().toLowerCase();

    if (!q) {
      document.querySelectorAll('.section').forEach(s => s.style.display = '');
      document.querySelectorAll('.link-card, .sub-group').forEach(el => el.style.display = '');
      noResults.style.display = 'none';
      // remove highlights
      document.querySelectorAll('mark').forEach(m => {
        m.replaceWith(m.textContent);
      });
      return;
    }

    let anyVisible = false;

    document.querySelectorAll('.section').forEach(section => {
      let sectionVisible = false;

      section.querySelectorAll('.sub-group').forEach(group => {
        let groupVisible = false;

        group.querySelectorAll('.link-card').forEach(card => {
          const name = card.querySelector('.link-name')?.textContent.toLowerCase() || '';
          const desc = card.querySelector('.link-desc')?.textContent.toLowerCase() || '';
          const tags = Array.from(card.querySelectorAll('.link-tag')).map(t => t.textContent.toLowerCase()).join(' ');

          if (name.includes(q) || desc.includes(q) || tags.includes(q)) {
            card.style.display = '';
            groupVisible = true;
          } else {
            card.style.display = 'none';
          }
        });

        // check sub-header
        const subTitle = group.querySelector('.sub-title')?.textContent.toLowerCase() || '';
        if (subTitle.includes(q)) {
          group.querySelectorAll('.link-card').forEach(c => c.style.display = '');
          groupVisible = true;
        }

        group.style.display = groupVisible ? '' : 'none';
        if (groupVisible) sectionVisible = true;
      });

      // check section title
      const secTitle = section.querySelector('.section-title')?.textContent.toLowerCase() || '';
      if (secTitle.includes(q)) {
        section.querySelectorAll('.link-card, .sub-group').forEach(el => el.style.display = '');
        sectionVisible = true;
      }

      section.style.display = sectionVisible ? '' : 'none';
      if (sectionVisible) { anyVisible = true; }

      // uncollapse matching sections
      if (sectionVisible) section.classList.remove('collapsed');
    });

    if (!anyVisible) {
      noResults.style.display = 'block';
      searchTerm.textContent = this.value;
    } else {
      noResults.style.display = 'none';
    }
  });

  // ===== KEYBOARD SHORTCUT =====
  document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      searchInput.focus();
      searchInput.select();
    }
  });