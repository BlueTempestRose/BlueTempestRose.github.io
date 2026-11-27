document.addEventListener('DOMContentLoaded', () => {
  // Project tag filter. Lab cards stay visible, they are not part of this filter.
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const tags = (card.getAttribute('data-tags') || '').split(' ');
        if (filter === 'all' || tags.includes(filter)) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Mobile tap support for timeline reveal. Deep dive buttons and logos must not toggle the card.
  document.querySelectorAll('.timeline-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.detail-btn, .brand-mark[data-hi]')) return;
      card.classList.toggle('expanded');
    });
  });

  // Deep dive dialog, populated from the matching <template> on the page.
  const dialog = document.getElementById('detailDialog');
  const dialogBody = document.getElementById('dialogBody');
  const dialogClose = document.getElementById('dialogClose');
  let opener = null;

  function openDetail(id) {
    const template = document.getElementById(`detail-${id}`);
    if (!dialog || !dialogBody || !template) return;

    dialogBody.replaceChildren(template.content.cloneNode(true));
    opener = document.activeElement;

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      dialog.setAttribute('open', '');
    }
    dialog.scrollTop = 0;
  }

  function closeDetail() {
    if (!dialog || !dialog.open) return;

    if (typeof dialog.close === 'function') {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }

    if (opener && typeof opener.focus === 'function') opener.focus();
    opener = null;
  }

  document.querySelectorAll('.detail-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      openDetail(btn.getAttribute('data-detail'));
    });
  });

  if (dialogClose) dialogClose.addEventListener('click', closeDetail);

  if (dialog) {
    // A click on the backdrop lands on the dialog itself, outside its box.
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      const outside = e.clientX < rect.left || e.clientX > rect.right ||
                      e.clientY < rect.top || e.clientY > rect.bottom;
      if (outside) closeDetail();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && dialog && dialog.open) {
      e.preventDefault();
      closeDetail();
    }
  });

  // Organization and tool spotlight. Click a logo to light up every matching part of the page.
  const SPOT_COLORS = {
    bofa: '#38bdf8',
    binghamton: '#a78bfa',
    bvc: '#f6b95f',
    bres: '#fb7185',
    bif: '#5eead4',
    rogo: '#a3e635',
    python: '#facc15',
    case: '#f472b6',
    proffie: '#22d3ee',
    opencode: '#e879f9'
  };

  const spotBar = document.getElementById('spotlightBar');
  const spotLabel = document.getElementById('spotlightLabel');
  const spotClear = document.getElementById('spotlightClear');
  const allSpotItems = document.querySelectorAll('[data-hi]');
  let activeSpot = null;

  function setSpotlight(key, label) {
    const next = activeSpot === key ? null : key;
    activeSpot = next;

    if (!next) {
      document.body.removeAttribute('data-spotlight');
      document.body.style.removeProperty('--spot');
      allSpotItems.forEach(item => item.classList.remove('spot-on'));
      if (spotBar) spotBar.hidden = true;
      return;
    }

    const color = SPOT_COLORS[next] || '#38bdf8';
    document.body.dataset.spotlight = next;
    document.body.style.setProperty('--spot', color);
    allSpotItems.forEach(item => {
      const keys = (item.getAttribute('data-hi') || '').split(' ');
      item.classList.toggle('spot-on', keys.includes(next));
    });

    if (spotLabel) spotLabel.innerHTML = `SPOTLIGHT: <b>${label || next}</b>`;
    if (spotBar) spotBar.hidden = false;
  }

  document.querySelectorAll('.logo-chip[data-hi], .brand-mark[data-hi], .toolkit span[data-hi], .tag[data-hi]').forEach(item => {
    const keys = (item.getAttribute('data-hi') || '').split(' ');
    if (keys.includes('neutral')) return;
    item.setAttribute('title', 'Highlight this across the site');
    item.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const key = keys[0];
      const label = (item.innerText || item.getAttribute('aria-label') || key).trim();
      setSpotlight(key, label);
    });
  });

  if (spotClear) spotClear.addEventListener('click', () => setSpotlight(activeSpot, null));

  // Email fallback: copy the address with a synchronous path first, so the button always responds.
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'lukecha210@gmail.com';
      const originalLabel = copyEmailBtn.textContent;
      const flash = (label) => {
        copyEmailBtn.textContent = label;
        window.setTimeout(() => {
          copyEmailBtn.textContent = originalLabel;
        }, 2200);
      };

      let copied = false;
      try {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.left = '-9999px';
        helper.style.top = '0';
        document.body.appendChild(helper);
        helper.select();
        copied = document.execCommand('copy');
        helper.remove();
      } catch (err) {
        copied = false;
      }

      if (copied) {
        flash('Email copied');
      } else if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email)
          .then(() => flash('Email copied'))
          .catch(() => flash('Copy: ' + email));
      } else {
        flash('Copy: ' + email);
      }
    });
  }
});
